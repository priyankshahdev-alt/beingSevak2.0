import { useRef, useState } from 'react';
import { api } from './api';

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      resolve(result.slice(result.indexOf(',') + 1));
    };
    reader.onerror = () => reject(new Error('Could not read that file.'));
    reader.readAsDataURL(file);
  });
}

/**
 * Images are resized to 1600px and converted to WebP in the browser, so the
 * upload stays well under the function body limit. PDFs go as-is.
 */
async function prepareFile(file) {
  const isImage = file.type.startsWith('image/') && file.type !== 'image/gif';

  if (isImage && typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file);
      const max = 1600;
      const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(bitmap, 0, 0, width, height);
      bitmap.close?.();

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.82));
      if (blob) {
        return {
          data: await fileToBase64(blob),
          mime: 'image/webp',
          width,
          height,
          filename: `${file.name.replace(/\.[^.]+$/, '')}.webp`,
        };
      }
    } catch {
      // Fall back to the original file.
    }
  }

  return {
    data: await fileToBase64(file),
    mime: file.type || 'application/octet-stream',
    filename: file.name,
  };
}

export function getPath(source, path) {
  return path
    .split('.')
    .reduce((value, key) => (value == null ? undefined : value[key]), source);
}

export function setPath(source, path, value) {
  const keys = path.split('.');
  const clone = Array.isArray(source) ? [...source] : { ...(source || {}) };
  let cursor = clone;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      cursor[key] = value;
      return;
    }
    const child = cursor[key];
    cursor[key] = Array.isArray(child) ? [...child] : { ...(child || {}) };
    cursor = cursor[key];
  });

  return clone;
}

function RowActions({ index, total, onMove, onRemove }) {
  return (
    <div className="adm-list-actions">
      <button
        type="button"
        className="adm-move-btn"
        onClick={() => onMove(index, -1)}
        disabled={index === 0}
        title="Move this item up"
      >
        <i className="fa-solid fa-arrow-up" aria-hidden="true" />
        Up
      </button>
      <button
        type="button"
        className="adm-move-btn"
        onClick={() => onMove(index, 1)}
        disabled={index === total - 1}
        title="Move this item down"
      >
        <i className="fa-solid fa-arrow-down" aria-hidden="true" />
        Down
      </button>
      <button
        type="button"
        className="adm-move-btn adm-move-btn-danger"
        onClick={() => onRemove(index)}
        title="Remove this item"
      >
        <i className="fa-solid fa-trash" aria-hidden="true" />
        Remove
      </button>
    </div>
  );
}

function ImageField({ field, value, onChange, id }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const prepared = await prepareFile(file);

      if (prepared.data.length * 0.75 > 2.5 * 1024 * 1024) {
        throw new Error('That file is too large. Use one under 2.5 MB.');
      }

      const result = await api('/api/admin/upload', {
        method: 'POST',
        body: {
          filename: prepared.filename,
          mime: prepared.mime,
          data: prepared.data,
          width: prepared.width,
          height: prepared.height,
        },
      });

      onChange(result.media.url);
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  return (
    <div className="adm-field adm-field-block">
      <label className="adm-label" htmlFor={id}>
        {field.label}
      </label>

      <div className="adm-image-field">
        <div className="adm-image-preview">
          {value ? (
            <img src={value} alt="" />
          ) : (
            <i className="fa-regular fa-image" aria-hidden="true" />
          )}
        </div>

        <div className="adm-image-controls">
          <input
            id={id}
            className="adm-input"
            value={value || ''}
            onChange={(event) => onChange(event.target.value)}
            placeholder="/images/... or https://..."
          />
          <button
            type="button"
            className="adm-btn adm-btn-quiet"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
          >
            {uploading ? 'Uploading…' : 'Upload'}
          </button>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*,application/pdf"
        hidden
        onChange={handleFile}
      />
      {error ? <span className="adm-error">{error}</span> : null}
    </div>
  );
}

function ListField({ field, value, onChange, idPrefix }) {
  const items = Array.isArray(value) ? value : [];

  function update(index, key, next) {
    onChange(items.map((item, i) => (i === index ? setPath(item, key, next) : item)));
  }

  function move(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  }

  function remove(index) {
    onChange(items.filter((_, i) => i !== index));
  }

  function add() {
    let draft = {};
    for (const itemField of field.fields) {
      const initial =
        itemField.type === 'number' ? 0 : itemField.type === 'checkbox' ? false : '';
      draft = setPath(draft, itemField.key, initial);
    }
    onChange([...items, draft]);
  }

  return (
    <div className="adm-field adm-field-block">
      <span className="adm-label">{field.label}</span>
      <span className="adm-hint">Use Up and Down to change the order.</span>

      <div className="adm-list-editor">
        {items.map((item, index) => (
          <div className="adm-list-item" key={`${field.key}-${index}`}>
            <div className="adm-list-head">
              <span className="adm-list-title">
                {field.itemLabel} {index + 1}
              </span>
              <RowActions index={index} total={items.length} onMove={move} onRemove={remove} />
            </div>
            <div className="adm-list-fields">
              {field.fields.map((itemField) => (
                <Field
                  key={itemField.key}
                  field={itemField}
                  value={getPath(item, itemField.key)}
                  onChange={(next) => update(index, itemField.key, next)}
                  idPrefix={`${idPrefix}-${index}`}
                />
              ))}
            </div>
          </div>
        ))}

        {items.length === 0 ? (
          <p className="adm-hint">Nothing here yet. Add the first {field.itemLabel.toLowerCase()}.</p>
        ) : null}

        <button type="button" className="adm-btn adm-btn-quiet adm-list-add" onClick={add}>
          <i className="fa-solid fa-plus" aria-hidden="true" />
          Add {field.itemLabel}
        </button>
      </div>
    </div>
  );
}

function StringListField({ field, value, onChange }) {
  const items = Array.isArray(value) ? value : [];

  function update(index, next) {
    onChange(items.map((item, i) => (i === index ? next : item)));
  }

  function move(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  }

  return (
    <div className="adm-field adm-field-block">
      <span className="adm-label">{field.label}</span>
      <span className="adm-hint">Use Up and Down to change the order.</span>

      <div className="adm-list-editor">
        {items.map((item, index) => (
          <div className="adm-string-item" key={`${field.key}-${index}`}>
            <span className="adm-mono">{index + 1}</span>
            <input
              className="adm-input"
              value={item || ''}
              onChange={(event) => update(index, event.target.value)}
            />
            <RowActions
              index={index}
              total={items.length}
              onMove={move}
              onRemove={(position) => onChange(items.filter((_, i) => i !== position))}
            />
          </div>
        ))}

        <button
          type="button"
          className="adm-btn adm-btn-quiet adm-list-add"
          onClick={() => onChange([...items, ''])}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" />
          Add {field.itemLabel}
        </button>
      </div>
    </div>
  );
}

export function Field({ field, value, onChange, idPrefix = 'field' }) {
  const id = `${idPrefix}-${field.key.replace(/\./g, '-')}`;

  if (field.type === 'list') {
    return <ListField field={field} value={value} onChange={onChange} idPrefix={id} />;
  }

  if (field.type === 'stringList') {
    return <StringListField field={field} value={value} onChange={onChange} />;
  }

  if (field.type === 'image') {
    return <ImageField field={field} value={value} onChange={onChange} id={id} />;
  }

  if (field.type === 'textarea') {
    return (
      <div className="adm-field">
        <label className="adm-label" htmlFor={id}>
          {field.label}
        </label>
        <textarea
          id={id}
          className="adm-input adm-textarea"
          rows={field.rows || 3}
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    );
  }

  if (field.type === 'checkbox') {
    return (
      <div className="adm-field adm-field-inline">
        <input
          id={id}
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
        <label className="adm-label" htmlFor={id}>
          {field.label}
        </label>
      </div>
    );
  }

  if (field.type === 'number') {
    return (
      <div className="adm-field">
        <label className="adm-label" htmlFor={id}>
          {field.label}
        </label>
        <input
          id={id}
          className="adm-input"
          type="number"
          value={value ?? 0}
          onChange={(event) =>
            onChange(event.target.value === '' ? 0 : Number(event.target.value))
          }
        />
      </div>
    );
  }

  return (
    <div className="adm-field">
      <label className="adm-label" htmlFor={id}>
        {field.label}
      </label>
      <input
        id={id}
        className="adm-input"
        value={value || ''}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
