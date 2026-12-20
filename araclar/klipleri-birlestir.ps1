# Flow/Kling kliplerini seslendirmenin cümle sınırlarına göre tek sayfa videosuna dizer.
# Her klip kendi zaman aralığına sığacak şekilde hızlandırılır/yavaşlatılır; sesleri atılır.
# Kullanım:
#   .\araclar\klipleri-birlestir.ps1 -Cikis video\minik-eller\sayfa-02.mp4 `
#       -Klipler video\minik-eller\flow\s02-k1-ham.mp4,video\minik-eller\flow\s02-k2-ham.mp4 `
#       -Sinirlar 0,8.63,14.42
# Sinirlar: her klibin başladığı an + son klibin bittiği an (klip sayısı + 1 değer).
param(
  [Parameter(Mandatory)] [string]   $Cikis,
  [Parameter(Mandatory)] [string[]] $Klipler,
  [Parameter(Mandatory)] [double[]] $Sinirlar
)
$ErrorActionPreference = 'Stop'
if ($Sinirlar.Count -ne $Klipler.Count + 1) { throw "Sinirlar, klip sayısından bir fazla olmalı." }
$inv = [Globalization.CultureInfo]::InvariantCulture
$girdi = @(); $filtre = @(); $etiket = ''
for ($i = 0; $i -lt $Klipler.Count; $i++) {
  $sure = [double](& ffprobe -v error -show_entries format=duration -of csv=p=0 $Klipler[$i])
  $hedef = $Sinirlar[$i + 1] - $Sinirlar[$i]
  $k = ($hedef / $sure).ToString('0.####', $inv)
  $girdi += '-i'; $girdi += $Klipler[$i]
  $filtre += "[${i}:v]setpts=${k}*PTS,fps=24,scale=1280:720,setsar=1[v$i]"
  $etiket += "[v$i]"
}
$filtre += "${etiket}concat=n=$($Klipler.Count):v=1:a=0[v]"
& ffmpeg -loglevel error -y @girdi -filter_complex ($filtre -join ';') -map '[v]' -an -c:v libx264 -crf 22 -preset medium -pix_fmt yuv420p -movflags +faststart $Cikis
& ffprobe -v error -show_entries format=duration -of csv=p=0 $Cikis
