#!/bin/bash
set -e
cd "$(dirname "$0")"
starts=(0 4.2 8.7 12.6 16.5 21.7 25.6 30.3 34.5 40.0 44.2 49.55)
END=53.0
rm -f list.txt
for i in $(seq 1 12); do
  s=${starts[$((i-1))]}; if [ $i -lt 12 ]; then e=${starts[$i]}; else e=$END; fi
  d=$(python3 -c "print(round($e-$s,3))")
  ffmpeg -v error -y -i vid/$i.mp4 -t $d -an -vf "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,setsar=1,tpad=stop_mode=clone:stop_duration=2" -t $d -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p seg$i.mp4
  echo "file seg$i.mp4" >> list.txt
done
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy video_mudo.mp4
ffmpeg -v error -y -i video_mudo.mp4 -i narracao.mp3 -filter_complex "[0:v]fade=t=out:st=52.3:d=0.7[v];[1:a]apad=pad_dur=2,atrim=0:$END[a]" -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p -c:a aac -b:a 192k -t $END -movflags +faststart final.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 final.mp4
