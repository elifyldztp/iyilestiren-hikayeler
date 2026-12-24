# Son indirilen Gemini videolarını sahne numaralarıyla projeye kopyalar ve kontrol tablosu çıkarır.
# Kullanım: powershell -File araclar/film/gemini-al.ps1 <hikaye-id> 02,05,08   (indirme sırasıyla)
param([string]$Id, [string]$Nolar)
$kok = Split-Path (Split-Path $PSScriptRoot); $ff = Join-Path $kok 'node_modules\ffmpeg-static\ffmpeg.exe'
$hedef = Join-Path $kok "filmler\gemini\$Id"; $no = $Nolar -split '[, ]+'
$v = @(Get-ChildItem "$env:USERPROFILE\Downloads\gemini_generated_video_*.mp4" | Sort-Object LastWriteTime -Descending | Select-Object -First $no.Count | Sort-Object LastWriteTime)
$girdi = @(); $filtre = ''; $etiket = ''
for ($i = 0; $i -lt $no.Count; $i++) {
  $d = Join-Path $hedef "$($no[$i]).mp4"; Copy-Item $v[$i].FullName $d -Force
  "$($no[$i]) <- $($v[$i].Name)"
  $girdi += '-i', $d; $filtre += "[$i`:v]fps=0.6,scale=384:-1,tile=6x1:nb_frames=6[t$i];"; $etiket += "[t$i]"
}
if ($no.Count -gt 1) { $filtre += "${etiket}vstack=inputs=$($no.Count)[c]" } else { $filtre = $filtre.Replace('[t0];', '[c]') }
& $ff -v error -y @girdi -filter_complex $filtre -map '[c]' -frames:v 1 (Join-Path $hedef 'kontrol.jpg')
