# Musik latar orisinal: petikan pentatonik lembut + bas. Pakai: musik.py keluar.wav durasi
import sys, wave, numpy as np
out, T = sys.argv[1], float(sys.argv[2]); sr = 44100; n = int(T*sr); a = np.zeros(n + sr*3)
rng = np.random.default_rng(7); beat = 60/96
hz = lambda m: 440*2**((m-69)/12)
def note(t, m, d, g, bright):
    k = int(d*sr); x = np.arange(k)/sr; i = int(t*sr)
    if i >= n: return
    s = sum(np.sin(2*np.pi*hz(m)*h*x)*bright**(h-1)*np.exp(-x*(2.2+h)) for h in range(1, 6))
    s *= np.minimum(1, x/0.006); a[i:i+k] += g*s[:len(a)-i]
chords = [(45, [57, 60, 64, 69, 72]), (41, [57, 60, 65, 69, 72]), (48, [55, 60, 64, 67, 72]), (43, [55, 59, 62, 67, 74])]
t, b = 0.0, 0
while t < T:
    root, ns = chords[(b//4) % 4]
    if b % 2 == 0: note(t, root, 1.6, .5, .35)
    note(t, ns[[0, 2, 3, 1][b % 4]], 1.2, .3, .5)
    note(t+beat/2, ns[rng.integers(1, 5)]+12*(b % 4 == 3), 1.2, .2, .5)
    t += beat; b += 1
for d, g in ((.29, .28), (.43, .16)):
    k = int(d*sr); e = np.zeros_like(a); e[k:] = a[:-k]; a = a + g*e
a = a[:n]; f = int(1.5*sr); a[-f:] *= np.linspace(1, 0, f); a = a/np.abs(a).max()*.6
w = wave.open(out, 'wb'); w.setparams((1, 2, sr, 0, 'NONE', '')); w.writeframes((a*32767).astype('<i2').tobytes()); w.close()
