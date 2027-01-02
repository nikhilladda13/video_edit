import subprocess
V='../hvid.895W/v/'
# clip, source start, place at, length
P=[('51820',0.4,0.0,1.3),('51817',0.2,4.3,1.1),('51816',0.3,7.7,1.1),('51822',1.0,11.0,1.2)]
a=['ffmpeg','-v','error','-y','-framerate','30','-i','f/%03d.jpg']
fc='';last='0:v'
for i,(n,ss,at,d) in enumerate(P,1):
    a+=['-ss',str(ss),'-t',str(d),'-i',V+n+'.mp4']
    fc+=(f"[{i}:v]fps=30,scale=1080:1920,format=gbrp,lutrgb=r='clip(val*1.7,0,255)':g='clip(val*1.7,0,255)':b='clip(val*1.7,0,255)',split[c{i}][m{i}];"
         f"[m{i}]format=gray,lut=y='clip((val-22)*2.6,0,255)'[k{i}];[c{i}][k{i}]alphamerge,format=rgba,fade=t=out:st={d-0.45:.2f}:d=0.45:alpha=1,setpts=PTS-STARTPTS+{at}/TB[p{i}];"
         f"[{last}][p{i}]overlay=eof_action=pass:enable='between(t,{at},{at+d})'[o{i}];")
    last=f'o{i}'
a+=['-i','../ug/music5.wav','-filter_complex',fc+f'[{last}]format=yuv420p[v]','-map','[v]','-map',f'{len(P)+1}:a','-af','afade=out:st=13.5:d=1.5,loudnorm=I=-14:TP=-1.5,aresample=48000',
    '-c:v','libx264','-crf','19','-preset','medium','-c:a','aac','-b:a','192k','-t','15','-movflags','+faststart','/home/user/laddas-logo/HOLI/Laddas-Holi-video-reel.mp4']
subprocess.run(a,check=True)
