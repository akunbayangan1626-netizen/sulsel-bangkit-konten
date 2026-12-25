# Pakai: [NARATOR=0..9] python narasi.py <folder suara> kalimat.json <folder keluar>  -> n000.wav ... dan durasi.json
import sys, os, json, wave, numpy as np, sherpa_onnx as so
d = sys.argv[1]+'/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'; L = json.load(open(sys.argv[2])); o = sys.argv[3]
c = so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx', text_encoder=d+'text_encoder.int8.onnx', vector_estimator=d+'vector_estimator.int8.onnx',
    vocoder=d+'vocoder.int8.onnx', tts_json=d+'tts.json', unicode_indexer=d+'unicode_indexer.bin', voice_style=d+'voice.bin')
t = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=c, num_threads=4))); D = []
g = so.GenerationConfig(); g.sid = int(os.environ.get('NARATOR', 4)); g.speed = 1.1; g.num_steps = 16; g.extra = {'lang': 'id'}
for i, s in enumerate(L):
    r = t.generate(s, g); sr = r.sample_rate; a = np.array(r.samples); k = np.where(np.abs(a) > .012)[0]
    a = a[max(0, k[0]-sr//50):k[-1]+sr//16]; a = a/np.abs(a).max()*.9; D.append(len(a)/sr)
    w = wave.open(f'{o}/n{i:03d}.wav', 'wb'); w.setparams((1, 2, sr, 0, 'NONE', '')); w.writeframes((a*32767).astype('<i2').tobytes()); w.close()
json.dump(D, open(o+'/durasi.json', 'w'))
