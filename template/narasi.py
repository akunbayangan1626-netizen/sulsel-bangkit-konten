# Pakai: python narasi.py <folder suara> kalimat.json <folder keluar>  -> n000.wav ... dan durasi.json
import sys, json, wave, numpy as np, sherpa_onnx as so
d = sys.argv[1]+'/vits-piper-id_ID-news_tts-medium'; L = json.load(open(sys.argv[2])); o = sys.argv[3]
m = so.OfflineTtsVitsModelConfig(model=d+'/id_ID-news_tts-medium.onnx', tokens=d+'/tokens.txt', data_dir=d+'/espeak-ng-data')
t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(vits=m, num_threads=4))); D = []
for i, s in enumerate(L):
    r = t.generate(s, sid=0, speed=.93); a = np.array(r.samples); k = np.where(np.abs(a) > .01)[0]
    a = a[max(0, k[0]-400):k[-1]+1200]; a = a/np.abs(a).max()*.9; D.append(len(a)/r.sample_rate)
    w = wave.open(f'{o}/n{i:03d}.wav', 'wb'); w.setparams((1, 2, r.sample_rate, 0, 'NONE', '')); w.writeframes((a*32767).astype('<i2').tobytes()); w.close()
json.dump(D, open(o+'/durasi.json', 'w'))
