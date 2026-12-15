/*
 * Extracts the three step photos from the flat infographic `q.jpeg` into
 * standalone PNGs so the "How It Works" band can render them as real HTML
 * instead of baked raster text.
 *
 * The source artwork has a flat #38B6FF background, so each crop is trimmed
 * to its content, then re-centred on a square canvas filled with that same
 * blue. The three images therefore render at a consistent visual scale and
 * blend seamlessly into the step cards.
 *
 * Source: public/images/q.jpeg (1600x1404)
 */

const fs = require("fs")
const path = require("path")
const { execFileSync } = require("child_process")

const ROOT = path.join(__dirname, "..")
const SRC = path.join(ROOT, "public", "images", "q.jpeg")
const OUT = path.join(ROOT, "public", "images", "metro")

const BG = { r: 56, g: 182, b: 255 } // #38B6FF — exact source background
const CANVAS = 600 // square output size
const PAD = 34 // px of breathing room inside the canvas

// x, y, width, height in source pixels (chose to exclude the chevron arrows)
const CROPS = {
  "metro-step-1-drop-off.png": [118, 398, 388, 500],
  "metro-step-2-crushing.png": [656, 428, 276, 470],
  "metro-step-3-bench.png": [1038, 540, 432, 300],
}

fs.mkdirSync(OUT, { recursive: true })

const ps = `
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$srcPath = '${SRC.replace(/'/g, "''")}'
$src = [System.Drawing.Bitmap]::new($srcPath)

function Test-Bg([System.Drawing.Color] $c) {
  $dr = $c.R - ${BG.r}; $dg = $c.G - ${BG.g}; $db = $c.B - ${BG.b}
  return ([Math]::Sqrt($dr*$dr + $dg*$dg + $db*$db) -lt 70)
}

${Object.entries(CROPS)
  .map(
    ([name, c]) => `
# ---- ${name} ----
$crop = New-Object System.Drawing.Bitmap(${c[2]}, ${c[3]})
$g = [System.Drawing.Graphics]::FromImage($crop)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.DrawImage($src, (New-Object System.Drawing.Rectangle(0,0,${c[2]},${c[3]})), (New-Object System.Drawing.Rectangle(${c[0]},${c[1]},${c[2]},${c[3]})), [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()

# trim to the content bounding box
$minX = ${c[2]}; $minY = ${c[3]}; $maxX = -1; $maxY = -1
for ($y = 0; $y -lt ${c[3]}; $y++) {
  for ($x = 0; $x -lt ${c[2]}; $x++) {
    if (-not (Test-Bg $crop.GetPixel($x,$y))) {
      if ($x -lt $minX) { $minX = $x }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
}
if ($maxX -lt 0) { $minX = 0; $minY = 0; $maxX = ${c[2]} - 1; $maxY = ${c[3]} - 1 }
$cw = $maxX - $minX + 1
$ch = $maxY - $minY + 1

# scale the subject to fit the padded canvas
$avail = ${CANVAS} - (2 * ${PAD})
$scale = [Math]::Min($avail / $cw, $avail / $ch)
$dw = [int][Math]::Round($cw * $scale)
$dh = [int][Math]::Round($ch * $scale)

$canvas = New-Object System.Drawing.Bitmap(${CANVAS}, ${CANVAS})
$g2 = [System.Drawing.Graphics]::FromImage($canvas)
$g2.Clear([System.Drawing.Color]::FromArgb(${BG.r}, ${BG.g}, ${BG.b}))
$g2.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g2.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g2.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$dx = [int][Math]::Round((${CANVAS} - $dw) / 2)
$dy = [int][Math]::Round((${CANVAS} - $dh) / 2)
$g2.DrawImage($crop, (New-Object System.Drawing.Rectangle($dx,$dy,$dw,$dh)), (New-Object System.Drawing.Rectangle($minX,$minY,$cw,$ch)), [System.Drawing.GraphicsUnit]::Pixel)
$g2.Dispose()
$crop.Dispose()

$canvas.Save('${path.join(OUT, name).replace(/'/g, "''")}', [System.Drawing.Imaging.ImageFormat]::Png)
$canvas.Dispose()
Write-Output "${name}  content=$($cw)x$($ch) -> drawn=$($dw)x$($dh)"
`
  )
  .join("\n")}

$src.Dispose()
`

execFileSync("powershell", ["-NoProfile", "-NonInteractive", "-Command", ps], {
  stdio: "inherit",
})
