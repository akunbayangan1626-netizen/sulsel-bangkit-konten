# Musik ceria orisinal 120 BPM + efek suara sesuai animasi. Pakai: musik_video.py fx.json keluar.wav
import sys, json, wave, numpy as np
J = json.load(open(sys.argv[1])); T = J['T']; sr = 44100; n = int(T*sr); a = np.zeros(n+sr*3); fx = np.zeros_like(a)
rng = np.random.default_rng(3); hz = lambda m: 440*2**((m-69)/12)
def put(b, t, s, g):
    i = max(0, int(t*sr)); s = s[:max(0, len(b)-i)]; b[i:i+len(s)] += g*s
ax = lambda d: np.arange(int(d*sr))/sr
def pluck(m, d=.6):
    x = ax(d); return sum(np.sin(2*np.pi*hz(m)*h*x)*.5**(h-1)*np.exp(-x*(4+2*h)) for h in range(1, 6))*np.minimum(1, x/.004)
def kick():
    x = ax(.3); return np.sin(2*np.pi*(48*x+9*(1-np.exp(-x*28))))*np.exp(-x*11)
def noise(d, dec, hp=True):
    x = ax(d); s = rng.normal(size=len(x)); s = np.diff(s, prepend=0) if hp else np.convolve(s, np.ones(24)/8, 'same'); return s*np.exp(-x*dec)
b = .5; roots = [45, 41, 48, 43]; ch = [[69, 72, 76, 81], [69, 72, 77, 81], [67, 72, 76, 79], [67, 71, 74, 79]]; pat = [0, 2, 1, 3, 2, 1, 3, 2]
for k in range(int(T/b)+1):
    t = k*b; q = (k//4) % 4
    if t >= T-.6: break
    put(a, t, kick(), .75 if k >= 4 or k % 2 == 0 else 0)
    if k % 2 == 1 and k >= 4: put(a, t, noise(.16, 26), .16)
    for h in (0, .25): put(a, t+h, noise(.05, 80), .07)
    put(a, t, pluck(roots[q], .5), .5); put(a, t+.25, pluck(roots[q]+12, .3), .2)
    for h in range(2): put(a, t+h*.25, pluck(ch[q][pat[(k*2+h) % 8]]), .24)
for t, kd in J['fx']:
    if kd == 'whoosh':
        x = ax(.45); s = np.convolve(rng.normal(size=len(x)), np.ones(18)/6, 'same')*np.sin(np.pi*x/.45)**2; put(fx, t, s, .5)
    elif kd in ('slam', 'stamp'):
        x = ax(.25); put(fx, t+.08, np.sin(2*np.pi*(70*x+5*(1-np.exp(-x*30))))*np.exp(-x*15)+.12*noise(.25, 40), .55 if kd == 'slam' else 1.1)
    elif kd == 'loom':
        for i in range(12): put(fx, i*.17+t, noise(.05, 70, False), .5)
    else:
        x = ax(.12); put(fx, t+.05, np.sin(2*np.pi*(620*x+1600*x*x))*np.exp(-x*28), .3)
v = np.zeros(n); duck = np.ones(n)
for t0, fl, d in J.get('say', []):
    r = wave.open(fl); q = np.frombuffer(r.readframes(r.getnframes()), '<i2')/32768; m = int(len(q)*sr/r.getframerate())
    put(v, t0, np.interp(np.arange(m)*r.getframerate()/sr, np.arange(len(q)), q), 1); duck[max(0, int((t0-.1)*sr)):int((t0+d+.15)*sr)] = .3
if J.get('say'): duck = np.convolve(np.pad(duck, 2000, 'edge'), np.ones(4001)/4001, 'valid')
a = a[:n]/np.abs(a[:n]).max()*.5*duck+fx[:n]*.7*np.maximum(duck, .4)+v*.9; f = int(1.2*sr); a[-f:] *= np.linspace(1, 0, f); a = np.tanh(a*1.1); a = a/np.abs(a).max()*.85
w = wave.open(sys.argv[2], 'wb'); w.setparams((1, 2, sr, 0, 'NONE', '')); w.writeframes((a*32767).astype('<i2').tobytes()); w.close()
