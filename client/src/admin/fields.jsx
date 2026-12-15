import { useRef, useState } from 'react';
import { useToast } from './Toast';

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

function uploadWithProgress(payload, onProgress) {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', '/api/admin/upload');
    request.withCredentials = true;
    request.setRequestHeader('Content-Type', 'application/json');
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () => {
      let data = null;
      try {
        data = JSON.parse(request.responseText);
      } catch {
        data = null;
      }
      if (request.status >= 200 && request.status < 300) {
        resolve(data || {});
      } else {
        reject(new Error(data?.error || `The upload failed (${request.status}).`));
      }
    };
    request.onerror = () => reject(new Error('The upload could not reach the admin API.'));
    request.send(JSON.stringify(payload));
  });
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

export function findAltField(fields, imageKey) {
  const candidates =
    imageKey === 'image' ? ['alt', 'imageAlt'] : [`${imageKey}Alt`, 'alt'];
  return (
    fields.find((field) => field.type === 'text' && candidates.includes(field.key)) || null
  );
}

export function groupedAltKeys(fields) {
  const keys = new Set();
  for (const field of fields) {
    if (field.type !== 'image') continue;
    const alt = findAltField(fields, field.key);
    if (alt) keys.add(alt.key);
  }
  return keys;
}

function IconAction({ icon, label, onClick, disabled, danger }) {
  return (
    <button
      type="button"
      className={`studio-icon-btn${danger ? ' is-danger' : ''}`}
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
    >
      <i className={`fa-solid ${icon}`} aria-hidden="true" />
    </button>
  );
}

function ImageField({ field, value, onChange, id, alt }) {
  const fileRef = useRef(null);
  const toast = useToast();
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const sizeHint =
    field.width && field.height
      ? `${field.width} × ${field.height} px`
      : 'Use a high-quality image · 1200 × 900 px or larger';

  async function handleFile(file) {
    if (!file) return;

    setUploading(true);
    setProgress(2);
    setError('');

    try {
      const prepared = await prepareFile(file);

      if (prepared.data.length * 0.75 > 2.5 * 1024 * 1024) {
        throw new Error('That file is too large. Use one under 2.5 MB.');
      }

      const result = await uploadWithProgress(
        {
          filename: prepared.filename,
          mime: prepared.mime,
          data: prepared.data,
          width: prepared.width,
          height: prepared.height,
          alt: alt?.value || '',
        },
        setProgress,
      );

      onChange(result.media.url);
      toast({ title: 'Image uploaded', text: 'The new image is ready to publish.' });
    } catch (uploadError) {
      const message = uploadError.message || 'Upload failed.';
      setError(message);
      toast({ title: 'Upload failed', text: message, tone: 'error' });
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div className="adm-field adm-field-block">
      <div className="adm-field-row">
        <label className="adm-label" htmlFor={id}>
          {field.label}
          {field.required ? <span style={{ color: 'var(--danger)' }}> *</span> : null}
        </label>
        <span className="studio-list-count">{sizeHint}</span>
      </div>

      <div
        className={`studio-dropzone${value ? ' is-filled' : ''}${dragging ? ' is-dragging' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          handleFile(event.dataTransfer.files?.[0]);
        }}
      >
        {value ? (
          <>
            <img src={value} alt="" />
            <div className="studio-dropzone-actions">
              <button
                type="button"
                className="studio-dropzone-replace"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
              >
                <i className="fa-solid fa-arrow-up-from-bracket" aria-hidden="true" />
                {uploading ? 'Uploading…' : 'Replace'}
              </button>
              <button
                type="button"
                className="studio-dropzone-clear"
                onClick={() => onChange('')}
                aria-label="Remove image"
                title="Remove image"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            className="studio-dropzone-empty"
            onClick={() => fileRef.current?.click()}
            style={{ border: 0, background: 'transparent', cursor: 'pointer', width: '100%' }}
          >
            <i className="fa-regular fa-image" aria-hidden="true" />
            <strong>{uploading ? 'Uploading image…' : 'Drop an image or click to upload'}</strong>
            <span>JPG, PNG or WebP · compressed automatically</span>
          </button>
        )}
      </div>

      {uploading ? (
        <div className="studio-progress" role="progressbar" aria-valuenow={progress}>
          <span style={{ width: `${Math.max(progress, 4)}%` }} />
        </div>
      ) : null}

      <input
        ref={fileRef}
        id={id}
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => handleFile(event.target.files?.[0])}
      />

      <details className="studio-url-details">
        <summary>Use an image URL instead</summary>
        <input
          className="adm-input"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder="https://…"
          style={{ marginTop: 7, fontFamily: 'var(--mono)', fontSize: 11.5 }}
          aria-label={`${field.label} URL`}
        />
      </details>

      {alt ? (
        <div className="adm-field" style={{ marginTop: 12 }}>
          <label className="adm-label" htmlFor={`${id}-alt`}>
            {alt.field.label || 'Image description (alt text)'}
          </label>
          <input
            id={`${id}-alt`}
            className="adm-input"
            value={alt.value || ''}
            onChange={(event) => alt.onChange(event.target.value)}
            placeholder="Describe the image for screen readers"
          />
        </div>
      ) : null}

      {error ? <span className="adm-error">{error}</span> : null}
    </div>
  );
}

function initialDraft(fields) {
  let draft = {};
  for (const field of fields) {
    let initial = '';
    if (field.type === 'number') initial = 0;
    else if (field.type === 'checkbox') initial = false;
    else if (field.type === 'list') initial = [];
    else if (field.type === 'stringList') initial = [];
    else if (field.type === 'select') initial = field.options?.[0]?.value || field.options?.[0] || '';
    draft = setPath(draft, field.key, initial);
  }
  return draft;
}

function ListField({ field, value, onChange, idPrefix }) {
  const items = Array.isArray(value) ? value : [];
  const max = Number(field.maxItems) || 0;
  const altKeys = groupedAltKeys(field.fields);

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
    if (max && items.length >= max) return;
    onChange([...items, initialDraft(field.fields)]);
  }

  return (
    <div className="adm-field adm-field-block">
      <div className="adm-field-row">
        <span className="adm-label">{field.label}</span>
        <span className="studio-list-count">
          {items.length}
          {max ? ` / ${max}` : ''}
        </span>
      </div>
      <span className="adm-hint">
        {field.description || 'Add, reorder and edit each item below.'}
      </span>

      <div className="studio-list-editor">
        {items.map((item, index) => (
          <div className="studio-list-item" key={`${field.key}-${index}`}>
            <div className="studio-list-head">
              <span className="studio-list-index">
                <span>{String(index + 1).padStart(2, '0')}</span>
                {field.itemLabel} {index + 1}
              </span>
              <div className="studio-list-actions">
                <IconAction
                  icon="fa-arrow-up"
                  label="Move up"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                />
                <IconAction
                  icon="fa-arrow-down"
                  label="Move down"
                  onClick={() => move(index, 1)}
                  disabled={index === items.length - 1}
                />
                <IconAction
                  icon="fa-trash"
                  label="Remove item"
                  onClick={() => remove(index)}
                  danger
                />
              </div>
            </div>

            <div className="studio-list-fields">
              {field.fields.map((itemField) => {
                if (altKeys.has(itemField.key)) return null;
                const altField =
                  itemField.type === 'image' ? findAltField(field.fields, itemField.key) : null;
                return (
                  <Field
                    key={itemField.key}
                    field={itemField}
                    value={getPath(item, itemField.key)}
                    onChange={(next) => update(index, itemField.key, next)}
                    idPrefix={`${idPrefix}-${index}`}
                    alt={
                      altField
                        ? {
                            field: altField,
                            value: getPath(item, altField.key) || '',
                            onChange: (next) => update(index, altField.key, next),
                          }
                        : null
                    }
                  />
                );
              })}
            </div>
          </div>
        ))}

        {max && items.length >= max ? (
          <span className="adm-hint">Maximum {max} items reached.</span>
        ) : (
          <button type="button" className="studio-add-row" onClick={add}>
            <i className="fa-solid fa-plus" aria-hidden="true" />
            Add {field.itemLabel}
          </button>
        )}
      </div>
    </div>
  );
}

function StringListField({ field, value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const max = Number(field.maxItems) || 0;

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
      <div className="adm-field-row">
        <span className="adm-label">{field.label}</span>
        <span className="studio-list-count">
          {items.length}
          {max ? ` / ${max}` : ''}
        </span>
      </div>
      <div className="studio-list-editor">
        {items.map((item, index) => (
          <div className="studio-string-item" key={`${field.key}-${index}`}>
            <span className="studio-list-index">
              <span>{String(index + 1).padStart(2, '0')}</span>
            </span>
            <input
              className="adm-input"
              value={item || ''}
              onChange={(event) => update(index, event.target.value)}
              aria-label={`${field.itemLabel} ${index + 1}`}
            />
            <div className="studio-list-actions">
              <IconAction
                icon="fa-arrow-up"
                label="Move up"
                onClick={() => move(index, -1)}
                disabled={index === 0}
              />
              <IconAction
                icon="fa-arrow-down"
                label="Move down"
                onClick={() => move(index, 1)}
                disabled={index === items.length - 1}
              />
              <IconAction
                icon="fa-trash"
                label="Remove"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                danger
              />
            </div>
          </div>
        ))}

        {max && items.length >= max ? null : (
          <button
            type="button"
            className="studio-add-row"
            onClick={() => onChange([...items, ''])}
          >
            <i className="fa-solid fa-plus" aria-hidden="true" />
            Add {field.itemLabel}
          </button>
        )}
      </div>
    </div>
  );
}

export function Field({ field, value, onChange, idPrefix = 'field', alt = null }) {
  const id = `${idPrefix}-${field.key.replace(/\./g, '-')}`;

  if (field.type === 'list') {
    return <ListField field={field} value={value} onChange={onChange} idPrefix={id} />;
  }

  if (field.type === 'stringList') {
    return <StringListField field={field} value={value} onChange={onChange} />;
  }

  if (field.type === 'image') {
    return (
      <ImageField field={field} value={value} onChange={onChange} id={id} alt={alt} />
    );
  }

  if (field.type === 'select') {
    const options = (field.options || []).map((option) =>
      typeof option === 'string' ? { value: option, label: option } : option,
    );
    return (
      <div className="adm-field">
        <label className="adm-label" htmlFor={id}>
          {field.label}
        </label>
        <select
          id={id}
          className="adm-input"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {field.hint ? <span className="adm-hint">{field.hint}</span> : null}
      </div>
    );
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
          maxLength={field.maxLength}
          onChange={(event) => onChange(event.target.value)}
        />
        {field.hint ? <span className="adm-hint">{field.hint}</span> : null}
        {field.maxLength ? (
          <span className="studio-list-count" style={{ textAlign: 'right' }}>
            {(value || '').length} / {field.maxLength}
          </span>
        ) : null}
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
        <label className="adm-label" htmlFor={id} style={{ margin: 0 }}>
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
        maxLength={field.maxLength}
        onChange={(event) => onChange(event.target.value)}
      />
      {field.hint ? <span className="adm-hint">{field.hint}</span> : null}
    </div>
  );
}
