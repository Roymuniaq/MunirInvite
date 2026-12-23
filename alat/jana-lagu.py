#!/usr/bin/env python3
"""Jana 9 instrumental untuk Munir Invite (MIDI -> FluidR3 GM -> MP3).

Perlu: pip install mido ; apt install fluidsynth fluid-soundfont-gm ffmpeg
Guna : python3 alat/jana-lagu.py FOLDER_LAGU_PENUH [nama-lagu ...]
Lagu penuh ditulis ke FOLDER_LAGU_PENUH (JANGAN letak dalam repo awam);
preview 30 saat ditulis ke muzik/preview/.

Hak: canon-d (Pachelbel) dan bridal-chorus (Wagner) ialah gubahan domain awam;
tujuh lagi gubahan asli untuk Munir Invite. FluidR3 GM berlesen MIT.
"""
import re, subprocess, sys, random
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import mido

SF2 = "/usr/share/sounds/sf2/FluidR3_GM.sf2"
AKAR = Path(__file__).resolve().parent.parent
N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def nota(s):
    m = re.fullmatch(r"([A-G])([#b]?)(\d)", s)
    return 12 * (int(m[3]) + 1) + N[m[1]] + {"#": 1, "b": -1, "": 0}[m[2]]


CH = {"": (0, 4, 7), "m": (0, 3, 7), "7": (0, 4, 7, 10), "maj7": (0, 4, 7, 11), "m7": (0, 3, 7, 10), "sus": (0, 5, 7)}


def kord(s, okt):
    m = re.fullmatch(r"([A-G][#b]?)(.*)", s)
    r = nota(m[1] + str(okt))
    return [r + i for i in CH[m[2]]]


class Lagu:
    def __init__(self, bpm):
        self.bpm, self.ev, self.ch, self.tamat = bpm, [], {}, 0
        self.r = random.Random(7)

    def inst(self, nama, prog, vol=90, pan=64, rev=60):
        c = 9 if prog is None else [i for i in range(16) if i != 9][len([x for x in self.ch.values() if x != 9])]
        self.ch[nama] = c
        if prog is not None:
            self.ev.append((0, 0, mido.Message("program_change", channel=c, program=prog)))
        for cc, v in ((7, vol), (10, pan), (91, rev)):
            self.ev.append((0, 0, mido.Message("control_change", channel=c, control=cc, value=v)))

    def n(self, i, t, d, p, v=80):
        """Not dengan sedikit kelainan masa dan tenaga supaya tak kaku."""
        t2 = max(0, t + self.r.uniform(-0.012, 0.012))
        v2 = max(1, min(127, int(v + self.r.uniform(-5, 5))))
        self.ev.append((t2, 2, mido.Message("note_on", channel=self.ch[i], note=p, velocity=v2)))
        self.ev.append((t2 + d * 0.96, 1, mido.Message("note_off", channel=self.ch[i], note=p, velocity=0)))
        self.tamat = max(self.tamat, t + d)

    def mel(self, i, t, s, v=88, geser=0):
        """'C5:1 D5:.5 -:.5' = not:tempoh, '-' = senyap. Pulang masa akhir."""
        for k in s.split():
            p, d = k.split(":")
            d = float(d)
            if p != "-":
                self.n(i, t, d, nota(p) + geser, v)
            t += d
        return t

    def simpan(self, f):
        TPB = 480
        m = mido.MidiFile(ticks_per_beat=TPB)
        tr = mido.MidiTrack(); m.tracks.append(tr)
        tr.append(mido.MetaMessage("set_tempo", tempo=mido.bpm2tempo(self.bpm)))
        a = 0
        for t, _, msg in sorted(self.ev, key=lambda x: (x[0], x[1])):
            k = int(t * TPB)
            tr.append(msg.copy(time=k - a)); a = k
        tr.append(mido.MetaMessage("end_of_track", time=TPB * 3))
        m.save(f)


# ------------------------------------------------------------ KLASIK KAHWIN
def canon():
    L = Lagu(60)
    L.inst("piano", 0, 100, 60); L.inst("tali", 48, 62, 74, 90); L.inst("harpa", 46, 78, 44, 80); L.inst("cello", 42, 74, 64, 80)
    K = ["D", "A", "Bm", "F#m", "G", "D", "G", "A"]
    bas = [nota(x) for x in "D3 A2 B2 F#2 G2 D2 G2 A2".split()]
    temaA = "F#5:1 E5:1 D5:1 C#5:1 B4:1 A4:1 B4:1 C#5:1"
    temaB = "D5:1 C#5:1 B4:1 A4:1 G4:1 F#4:1 G4:1 E4:1"
    v1 = "D4:.5 F#4:.5 A4:.5 G4:.5 F#4:.5 D4:.5 F#4:.5 E4:.5 D4:.5 B3:.5 D4:.5 A4:.5 G4:.5 B4:.5 A4:.5 G4:.5"
    lari = ("A5:.25 F#5:.125 G5:.125 A5:.25 F#5:.125 G5:.125 A5:.125 A4:.125 B4:.125 C#5:.125 D5:.125 E5:.125 F#5:.125 G5:.125 "
            "F#5:.25 D5:.125 E5:.125 F#5:.25 F#4:.125 G4:.125 A4:.125 B4:.125 A4:.125 G4:.125 A4:.125 F#4:.125 G4:.125 A4:.125 "
            "G4:.25 B4:.125 A4:.125 G4:.25 F#4:.125 E4:.125 F#4:.125 E4:.125 D4:.125 E4:.125 F#4:.125 G4:.125 A4:.125 B4:.125 "
            "G4:.25 B4:.125 A4:.125 B4:.25 C#5:.125 D5:.125 A4:.125 B4:.125 C#5:.125 D5:.125 E5:.125 F#5:.125 G5:.125 A5:.125")
    for r in range(10):
        t = r * 8
        for i, c in enumerate(K):
            L.n("cello", t + i, 1, bas[i], 62 if r else 70)
            a = kord(c, 4)
            if r >= 1:
                for j, p in enumerate((a[0], a[1], a[2], a[0] + 12)):
                    L.n("harpa", t + i + j * .25, .6, p, 56)
            if r >= 3:
                for p in a:
                    L.n("tali", t + i, 1, p, 48 + min(r, 7) * 3)
    P = [None, temaA, temaB, v1, lari, None, temaA, lari, lari, temaA]
    for r, m in enumerate(P):
        if m:
            L.mel("piano", r * 8, m, 84)
    L.mel("piano", 24, temaA, 62); L.mel("piano", 48, temaB, 66, 0); L.mel("piano", 40, v1, 80, 12)
    L.mel("tali", 56, temaA, 74); L.mel("tali", 64, temaB, 74)
    for p in ("D2", "A2", "D3"): L.n("cello", 80, 3, nota(p), 66)
    for j, p in enumerate("D4 F#4 A4 D5 F#5".split()): L.n("harpa", 80 + j * .1, 3, nota(p), 66)
    return L


def bridal():
    L = Lagu(76)
    L.inst("organ", 19, 62, 64, 100); L.inst("piano", 0, 96); L.inst("tali", 48, 80, 70, 90); L.inst("harpa", 46, 74, 40, 80); L.inst("horn", 60, 60, 84, 90)
    A = ("C4:1 F4:.75 F4:.25 F4:2 C4:1 G4:.75 E4:.25 F4:2 C4:1 F4:.75 Bb4:.25 Bb4:1 A4:.75 G4:.25 F4:1 E4:.75 F4:.25 G4:2 "
         "C4:1 F4:.75 F4:.25 F4:2 C4:1 G4:.75 E4:.25 F4:2 C4:1 F4:.75 A4:.25 C5:1 A4:.75 F4:.25 D4:1 G4:.75 A4:.25 F4:2")
    KA = "F F C F F Bb F C F F C F F F Gm7 F".split()
    KA = [k if k != "Gm7" else "Gm" for k in KA]
    B = "A4:1 C5:.75 D5:.25 C5:1 A4:1 Bb4:1 D5:.75 E5:.25 D5:2 C5:1 A4:.75 G4:.25 F4:1 A4:1 G4:1 A4:.75 Bb4:.25 C5:2"
    KB = "F F Bb Bb F Dm C C7".split()
    t = 0
    def iring(t, K, kuat):
        for i, c in enumerate(K):
            a = kord(c, 3)
            L.n("tali", t + i * 2, 2, a[0] - 12, kuat)
            for p in a[:3]: L.n("tali", t + i * 2, 2, p, kuat - 6)
            for j, p in enumerate((a[0], a[1], a[2], a[0] + 12)): L.n("harpa", t + i * 2 + j * .5, .9, p + 12, kuat - 8)
    for i, j in enumerate("C4 F4 A4 C5".split()): L.n("harpa", i, 2, nota(j), 70)
    t = 4
    iring(t, KA, 56); L.mel("piano", t, A, 86, 12); t += 32
    iring(t, KB, 60); L.mel("piano", t, B, 86); L.mel("piano", t, B, 60, 12); t += 16
    iring(t, KA, 72); L.mel("tali", t, A, 92, 12); L.mel("piano", t, A, 78, 12); L.mel("horn", t, A, 62); L.mel("organ", t, A, 60); t += 32
    for p in ("F2", "C3", "F3", "A3", "C4", "F4", "A4"): L.n("tali", t, 4, nota(p), 76)
    return L


# ------------------------------------------------------------ LAGU TERKINI
def lembayung():
    L = Lagu(74)
    L.inst("piano", 0, 104); L.inst("pad", 89, 58, 64, 100); L.inst("bas", 33, 84); L.inst("tali", 48, 70, 80, 90); L.inst("dram", None, 78); L.inst("gitar", 25, 60, 36)
    V = "Am7 Fmaj7 C G".split(); R = "F G Em Am F G C C".split()
    v = "-:.5 E5:.5 E5:.5 D5:.5 E5:1 C5:1 -:.5 C5:.5 C5:.5 B4:.5 A4:1.5 G4:.5 -:.5 G4:.5 C5:.5 D5:.5 E5:1 D5:.5 C5:.5 D5:3 -:1"
    v2 = "-:.5 E5:.5 G5:.5 E5:.5 D5:1 E5:1 -:.5 C5:.5 D5:.5 E5:.5 C5:1.5 A4:.5 -:.5 G4:.5 C5:.5 E5:.5 G5:1 E5:.5 D5:.5 D5:3 -:1"
    r = ("A5:1.5 G5:.5 F5:1 E5:1 G5:1.5 D5:.5 D5:2 -:.5 E5:.5 G5:.5 A5:.5 B5:1 G5:1 A5:3 G5:.5 E5:.5 "
         "A5:1.5 G5:.5 F5:1 A5:1 G5:1.5 E5:.5 D5:1 B4:1 C5:4 -:4")
    def iring(t, K, tahap):
        for i, c in enumerate(K):
            x = t + i * 4; a = kord(c, 3); u = kord(c, 4)
            pola = (a[0], a[2], u[0], u[1], u[2], u[1], u[0], a[2])
            for j, p in enumerate(pola): L.n("piano", x + j * .5, 1, p, 50 + tahap * 4 - (j % 2) * 5)
            for p in u[:3]: L.n("pad", x, 4, p, 44 + tahap * 4)
            if tahap >= 1:
                for d, w in ((0, 1.5), (1.5, .5), (2, 1.5), (3.5, .5)): L.n("bas", x + d, w, a[0] - 12, 70)
            if tahap >= 2:
                for p in u[:3]: L.n("tali", x, 4, p + (12 if p < 65 else 0), 56)
                for b in range(4):
                    L.n("dram", x + b, .2, 36 if b % 2 == 0 else 38, 72)
                    L.n("dram", x + b, .1, 42, 46); L.n("dram", x + b + .5, .1, 42, 34)
                L.n("dram", x + 2.5, .2, 36, 54)
    t = 0; iring(t, V, 0); t += 16
    iring(t, V, 0); L.mel("piano", t, v, 84); t += 16
    iring(t, V, 1); L.mel("piano", t, v2, 88); t += 16
    iring(t, R, 2); L.mel("piano", t, r, 98); L.mel("tali", t, r, 62); t += 32
    iring(t, V, 1); L.mel("piano", t, v2, 84); t += 16
    for p in ("F2", "C3", "A3", "C4", "E4", "G4"): L.n("piano", t, 4, nota(p), 60)
    for p in ("C2", "G2", "C4", "E4", "G4", "C5"): L.n("piano", t + 4, 4, nota(p), 62)
    return L


def janji():
    L = Lagu(96)
    L.inst("gitar", 25, 98, 50); L.inst("gitar2", 24, 74, 84); L.inst("glok", 9, 56, 74, 90); L.inst("bas", 32, 90); L.inst("tali", 48, 60, 64, 90); L.inst("dram", None, 70); L.inst("siul", 78, 54, 60, 90)
    V = "G D Em C".split(); R = "C D G Em C D G G".split()
    v = "B4:1 D5:.5 B4:.5 A4:1 G4:1 A4:1 F#4:.5 A4:.5 D5:2 B4:1 G4:.5 B4:.5 E5:1 D5:1 C5:1 B4:.5 A4:.5 G4:1 -:1"
    r = "E5:1 E5:.5 D5:.5 C5:1 E5:1 D5:1 D5:.5 C5:.5 A4:1 D5:1 B4:1 D5:1 G5:1.5 F#5:.5 E5:3 -:1 E5:1 E5:.5 D5:.5 C5:1 E5:1 F#5:1 E5:.5 D5:.5 A4:1 C5:1 B4:3 A4:1 G4:3 -:1"
    def iring(t, K, tahap):
        for i, c in enumerate(K):
            x = t + i * 4; a = kord(c, 3); u = kord(c, 4)
            for j, k in enumerate((0, 2, 3, 4, 2, 3, 5, 3)):
                p = (a + u)[k]; L.n("gitar", x + j * .5, .9, p, 74 if j % 4 == 0 else 60)
            if tahap >= 1:
                L.n("bas", x, 1.5, a[0] - 12, 78); L.n("bas", x + 2, 1, a[2] - 12, 68); L.n("bas", x + 3, 1, a[0] - 12, 66)
                for b in range(4): L.n("dram", x + b, .2, 54 if b % 2 else 36, 60); L.n("dram", x + b + .5, .1, 70, 44)
            if tahap >= 2:
                for p in u[:3]: L.n("tali", x, 4, p, 58)
                L.n("dram", x + 1, .2, 39, 50); L.n("dram", x + 3, .2, 39, 54)
    t = 0; iring(t, V, 0); t += 16
    iring(t, V, 0); L.mel("gitar2", t, v, 92); t += 16
    iring(t, V, 1); L.mel("gitar2", t, v, 94); L.mel("glok", t, v, 52, 12); t += 16
    iring(t, R, 2); L.mel("siul", t, r, 84); L.mel("gitar2", t, r, 80); t += 32
    iring(t, V, 1); L.mel("gitar2", t, v, 92); L.mel("glok", t, v, 52, 12); t += 16
    for j, p in enumerate("G2 D3 G3 B3 D4 G4".split()): L.n("gitar", t + j * .06, 4, nota(p), 76)
    return L


def tarian():
    """Tema T21/V11. 96 BPM: ayunan pasangan = 2 ketuk, tapak tangan bertemu pada bar 3."""
    L = Lagu(96)
    L.inst("gitar", 24, 92, 48, 70); L.inst("piano", 0, 100, 64, 80); L.inst("tali", 48, 66, 74, 100); L.inst("cello", 42, 74, 84, 90); L.inst("seruling", 73, 64, 54, 100)
    L.inst("harpa", 46, 70, 40, 100); L.inst("bas", 32, 84); L.inst("glok", 9, 40, 80, 100); L.inst("dram", None, 62)
    A = "D A Bm F#m G D Em A".split(); B = "G A F#m Bm G A D D".split()
    a = ("F#5:1.5 E5:.5 D5:1 A4:1 C#5:1.5 D5:.5 E5:2 D5:1.5 C#5:.5 B4:1 F#4:1 A4:3 -:1 "
         "B4:1 C#5:.5 D5:.5 G5:1 F#5:.5 G5:.5 F#5:1.5 E5:.5 D5:1 A4:1 G4:1 B4:.5 E5:.5 G5:1 F#5:.5 E5:.5 E5:2 C#5:1 A4:1")
    b = ("G5:1.5 F#5:.5 G5:1 B5:1 A5:1.5 G5:.5 E5:2 F#5:1.5 E5:.5 F#5:1 A5:1 F#5:1 D5:1 B4:2 "
         "B4:1 D5:1 G5:1 F#5:.5 E5:.5 E5:1.5 F#5:.5 G5:1 E5:1 F#5:1.5 E5:.5 D5:2 D5:3 -:1")
    c = "F#4:2 A4:2 E4:2 A4:2 D4:2 F#4:2 C#4:2 F#4:2 G4:2 B4:2 F#4:2 A4:2 G4:2 B4:2 A4:2 C#5:2"
    def iring(t, K, tahap):
        for i, k in enumerate(K):
            x = t + i * 4; r = kord(k, 3); u = kord(k, 4)
            for j, p in enumerate((r[0], r[2], u[0], u[1], u[2], u[1], u[0], r[2])): L.n("gitar", x + j * .5, 1, p, 70 if j % 4 == 0 else 54)
            L.n("bas", x, 1.8, r[0] - 12, 72); L.n("bas", x + 2, 1.8, r[2] - 12 if r[2] - 12 < 52 else r[0] - 12, 60)
            if tahap:
                for p in u[:3]: L.n("tali", x, 4, p, 46 + tahap * 6)
                for d in range(4): L.n("dram", x + d + .5, .1, 70, 34); L.n("dram", x + d, .1, 70, 24)
                L.n("dram", x, .2, 36, 48); L.n("dram", x + 2, .2, 36, 40)
            if tahap > 1:
                L.n("harpa", x, 2, u[2] + 12, 50); L.n("harpa", x + 1, 2, u[0] + 12, 44)
    for j, p in enumerate("D3 A3 D4 F#4 A4 D5".split()): L.n("harpa", j * .5, 3, nota(p), 62)
    for j, p in enumerate("G2 D3 G3 B3 D4 G4".split()): L.n("harpa", 4 + j * .33, 2, nota(p), 60)
    for j, p in enumerate("A2 E3 A3 C#4 E4 A4".split()): L.n("harpa", 6 + j * .25, 2, nota(p), 64)
    for p in ("D4", "F#4", "A4"): L.n("tali", 0, 4, nota(p), 40)
    for p in ("G4", "B4", "D5"): L.n("tali", 4, 2, nota(p), 46)
    for p in ("A4", "C#5", "E5"): L.n("tali", 6, 2, nota(p), 52)
    t = 8; iring(t, A, 1); L.mel("piano", t, a, 90); t += 32
    iring(t, A, 1); L.mel("piano", t, a, 88); L.mel("cello", t, c, 66); L.mel("glok", t, a, 34, 12); t += 32
    iring(t, B, 2); L.mel("piano", t, b, 96); L.mel("seruling", t, b, 72); t += 32
    iring(t, A, 2); L.mel("piano", t, a, 92); L.mel("seruling", t, a, 60, 12); L.mel("cello", t, c, 68); t += 32
    for j, p in enumerate("D2 A2 D3 F#3 A3 D4 F#4 A4 D5".split()): L.n("harpa", t + j * .22, 5, nota(p), 62)
    for p in ("D3", "A3", "D4", "F#4"): L.n("tali", t, 5, nota(p), 50)
    L.n("piano", t, 5, nota("D5"), 78)
    return L


# ------------------------------------------------------ IRAMA LAGU KLASIK
def joget():
    """Joget: rentak 3 melawan 2 (6/8), biola + akordion."""
    L = Lagu(168)  # satu ketuk = not kuaver x 1/3 bar; 1 bar = 3 ketuk
    L.inst("biola", 40, 104, 56, 60); L.inst("akordion", 21, 74, 84, 50); L.inst("bas", 32, 96); L.inst("gitar", 24, 80, 40); L.inst("gendang", None, 100); L.inst("gong", 14, 44, 64, 90)
    A = "G D D7 G G C D7 G".split(); B = "C G D7 G C G D7 G".split()
    m1 = ("D5:1 G5:1 A5:1 B5:1.5 A5:.5 G5:1 A5:1 F#5:1 D5:1 E5:.5 F#5:.5 G5:2 "
          "B5:1 A5:.5 G5:.5 E5:1 C5:1 E5:1 G5:1 F#5:1 A5:.5 G5:.5 F#5:1 G5:2 -:1")
    m2 = ("E5:1 G5:1 C6:1 B5:1 G5:1 D5:1 A5:.5 B5:.5 A5:1 F#5:1 G5:1 B5:1 D6:1 "
          "C6:1 B5:.5 A5:.5 G5:1 B5:1 A5:.5 G5:.5 D5:1 F#5:1 E5:.5 F#5:.5 A5:1 G5:2 -:1")
    def iring(t, K, penuh):
        for i, c in enumerate(K):
            x = t + i * 3; a = kord(c, 3)
            L.n("bas", x, 1.4, a[0] - 12, 88); L.n("bas", x + 1.5, .9, a[2] - 12, 74); L.n("bas", x + 2.5, .5, a[0] - 12, 62)
            for d in (.5, 1, 2, 2.5):
                for p in a[:3]: L.n("gitar", x + d, .35, p + 12, 62)
            if penuh:
                # kaki kiri 2, tangan kanan 3
                L.n("gendang", x, .3, 64, 96); L.n("gendang", x + 1.5, .3, 64, 84)
                for d, v in ((0, 60), (.5, 50), (1, 78), (2, 82), (2.5, 56)): L.n("gendang", x + d, .2, 63 if d in (1, 2) else 62, v)
                for d in (0, 1, 2): L.n("gendang", x + d, .1, 54, 46)
            if i % 4 == 0: L.n("gong", x, 3, 43, 70)
    t = 0; iring(t, A[:4], True); t += 12
    for u in range(2):
        iring(t, A, True); L.mel("biola", t, m1, 96); (u and L.mel("akordion", t, m1, 74, -12)); t += 24
        iring(t, A, True); L.mel("biola" if u else "akordion", t, m1, 92); t += 24
        iring(t, B, True); L.mel("biola", t, m2, 98); L.mel("akordion", t, m2, 66, -12); t += 24
        iring(t, B, True); L.mel("akordion", t, m2, 90); (u and L.mel("biola", t, m2, 84)); t += 24
    for p in ("G2", "D3", "G3", "B3", "G4"): L.n("gitar", t, 2, nota(p), 84)
    L.n("biola", t, 2, nota("G5"), 92); L.n("gendang", t, .3, 64, 100); L.n("gong", t, 4, 43, 84)
    return L


def zapin():
    """Zapin: petikan gambus dalam D harmonik minor, marwas bersahutan."""
    L = Lagu(104)
    L.inst("gambus", 24, 112, 54, 45); L.inst("biola", 40, 84, 80, 70); L.inst("akordion", 21, 66, 40, 60); L.inst("bas", 32, 92); L.inst("marwas", None, 104)
    t = 0
    for p, d in (("D4", .5), ("F4", .5), ("A4", .5), ("Bb4", .25), ("A4", .25), ("G4", .5), ("F4", .5), ("E4", .5), ("C#4", .5), ("D4", 3), ("A3", 1)):
        L.n("gambus", t, d, nota(p), 84); L.n("gambus", t, d, nota(p) - 12, 56); t += d
    t0 = t
    a = ("D4:.5 D4:.25 E4:.25 F4:.5 G4:.5 A4:1 A4:.5 Bb4:.25 A4:.25 G4:.5 G4:.25 A4:.25 Bb4:.5 A4:.5 G4:.5 F4:.5 E4:1 "
         "E4:.5 E4:.25 F4:.25 G4:.5 A4:.5 Bb4:.5 A4:.5 G4:.5 F4:.5 E4:.5 F4:.25 E4:.25 D4:.5 C#4:.5 D4:2")
    b = ("A4:.5 D5:.5 D5:.5 C#5:.25 D5:.25 E5:.5 D5:.5 C5:.5 Bb4:.5 A4:.5 Bb4:.25 A4:.25 G4:.5 A4:.5 Bb4:2 "
         "G4:.5 Bb4:.5 A4:.5 G4:.5 F4:.5 A4:.5 G4:.5 F4:.5 E4:.5 G4:.25 F4:.25 E4:.5 C#4:.5 D4:2")
    KA = "Dm Gm A Dm".split(); KB = "Dm Gm Gm Dm".split()
    def iring(t, K, tahap):
        for i, c in enumerate(K):
            x = t + i * 4; k = kord(c, 2)
            for d, w, p in ((0, 1, k[0]), (1.5, .5, k[0]), (2, 1, k[2]), (3, .5, k[0]), (3.5, .5, k[2])): L.n("bas", x + d, w, p, 84)
            for d, n, v in ((0, 64, 96), (.75, 63, 62), (1, 62, 74), (1.5, 64, 80), (2, 63, 70), (2.5, 62, 62), (2.75, 62, 54), (3, 64, 92), (3.5, 62, 76)): L.n("marwas", x + d, .2, n, v)
            if tahap:
                for d in (.5, 1.5, 2.5, 3.5): L.n("marwas", x + d, .1, 54, 40)
                for p in kord(c, 4)[:3]: L.n("akordion", x, 3.8, p, 46)
        # kopak: tepukan marwas di hujung rangkap
        for d in (12, 12.5, 13, 13.25, 13.5, 14, 14.5, 14.75, 15): L.n("marwas", t + d, .15, 60, 78)
    t = t0
    for u in range(2):
        iring(t, KA, u); L.mel("gambus", t, a, 100); L.mel("gambus", t, a, 58, -12); t += 16
        iring(t, KA, u); L.mel("gambus", t, a, 98); (L.mel("biola", t, a, 74, 12)); t += 16
        iring(t, KB, 1); L.mel("biola", t, b, 90); L.mel("gambus", t, b, 72); t += 16
        iring(t, KB, 1); L.mel("gambus", t, b, 100); L.mel("akordion", t, b, 70); t += 16
    for p in ("D3", "A3", "D4", "F4", "A4"): L.n("gambus", t, 3, nota(p), 92)
    L.n("marwas", t, .3, 64, 104); L.n("bas", t, 3, nota("D2"), 90)
    return L


# ------------------------------------------------------------ LAGU CAMPUR
def riang():
    L = Lagu(116)
    L.inst("uke", 24, 92, 44); L.inst("marimba", 12, 88, 80, 60); L.inst("bas", 32, 94); L.inst("dram", None, 84); L.inst("klarinet", 71, 70, 60, 60); L.inst("tali", 45, 66, 70, 70)
    A = "F C Dm Bb".split(); B = "Bb C F Dm Bb C F F".split()
    a = "C5:.5 A4:.5 C5:.5 F5:1 E5:.5 D5:.5 C5:.5 G4:.5 C5:.5 E5:.5 D5:1.5 C5:1 A4:.5 D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:.5 F5:.5 D5:.5 C5:.5 Bb4:1.5 -:1"
    b = "D5:.5 F5:.5 Bb5:1 A5:.5 G5:.5 F5:1 E5:.5 G5:.5 C6:1 Bb5:.5 A5:.5 G5:1 A5:1.5 G5:.5 F5:1 C5:1 D5:2 F5:2 D5:.5 F5:.5 Bb5:1 A5:.5 G5:.5 D5:1 E5:.5 F5:.5 G5:1 E5:1 C5:1 F5:3 -:1 F5:.5 C5:.5 F5:1 -:2"
    def iring(t, K, tahap):
        for i, c in enumerate(K):
            x = t + i * 4; k = kord(c, 4); s = kord(c, 2)
            for d, v in ((0, 76), (1, 62), (1.5, 54), (2.5, 66), (3, 60), (3.5, 52)):
                for j, p in enumerate(k[:3]): L.n("uke", x + d + j * .015, .4, p, v)
            for d, p in ((0, s[0]), (1.5, s[0]), (2, s[2]), (3, s[0])): L.n("bas", x + d, .8, p + 12 if p < 38 else p, 84)
            if tahap:
                for b2 in range(4): L.n("dram", x + b2, .2, 36, 72); L.n("dram", x + b2 + .5, .1, 70, 50)
                for d in (1, 3): L.n("dram", x + d, .2, 39, 72); L.n("dram", x + d, .2, 54, 56)
                for d in (0, .5, 1.5, 2, 3): L.n("tali", x + d, .3, k[int(d) % 3] + 12, 50)
    t = 0; iring(t, A, 0); t += 16
    for u in range(2):
        iring(t, A, u); L.mel("marimba", t, a, 94); t += 16
        iring(t, A, 1); L.mel("marimba", t, a, 92); L.mel("klarinet", t, a, 66); t += 16
        iring(t, B, 1); L.mel("klarinet", t, b, 88); L.mel("marimba", t, b, 70); t += 32
    for p in ("F3", "A3", "C4", "F4"): L.n("uke", t, 2, nota(p), 84)
    L.n("marimba", t, 2, nota("F5"), 90); L.n("bas", t, 2, nota("F2"), 88)
    return L


def berinai():
    L = Lagu(66)
    L.inst("seruling", 73, 92, 58, 95); L.inst("harpa", 46, 86, 44, 90); L.inst("tali", 48, 66, 74, 100); L.inst("biola", 40, 80, 84, 95); L.inst("bas", 32, 80); L.inst("gendang", None, 78); L.inst("gong", 14, 40, 64, 100)
    A = "Dm Bb F C Dm Gm A Dm".split()
    a = ("A4:1 D5:1.5 E5:.5 F5:.75 E5:.25 D5:2 F5:1 E5:.5 D5:.5 C5:3 A4:1 G4:.5 A4:.5 C5:1 E5:1 D5:.5 C5:.5 "
         "D5:1.5 E5:.5 F5:1 A5:1 G5:.75 F5:.25 D5:2 Bb4:1 A4:.5 C#5:.5 E5:1 F5:.5 E5:.5 C#5:1 D5:4")
    a = a.replace("D5:2 F5:1 E5:.5 D5:.5 C5:3 A4:1", "D5:1 F5:1 E5:.5 D5:.5 C5:2.5 A4:.5 C5:1").replace("G4:.5 A4:.5 C5:1 E5:1 D5:.5 C5:.5", "G4:.5 A4:.5 C5:1 E5:1 D5:.5 C5:.5")
    def iring(t, tahap):
        for i, c in enumerate(A):
            x = t + i * 4; k = kord(c, 3); u = kord(c, 4)
            for j, p in enumerate((k[0], k[2], u[0], u[1], u[2], u[1], u[0], k[2])): L.n("harpa", x + j * .5, 1.2, p, 62)
            for p in u[:3]: L.n("tali", x, 4, p, 46 + tahap * 7)
            L.n("bas", x, 3.5, k[0] - 12, 66)
            if tahap:
                for d, n, v in ((0, 64, 74), (1.5, 62, 48), (2, 63, 56), (3, 64, 60), (3.5, 62, 46)): L.n("gendang", x + d, .3, n, v)
            if i % 4 == 0: L.n("gong", x, 4, 38, 60)
    def akhir(m, t, inst, v, g=0):
        e = L.mel(inst, t, m, v, g); return e
    t = 0
    for j, p in enumerate("D3 A3 D4 F4 A4 D5".split()): L.n("harpa", t + j * .4, 3, nota(p), 66)
    t = 4; iring(t, 0); akhir(a, t, "seruling", 88); t += 32
    iring(t, 1); akhir(a, t, "biola", 86); akhir(a, t, "seruling", 58, 12); t += 32
    for j, p in enumerate("D3 A3 D4 F4 A4 D5".split()): L.n("harpa", t + j * .15, 4, nota(p), 64)
    for p in ("D3", "A3", "D4", "F4"): L.n("tali", t, 4, nota(p), 56)
    return L


SEMUA = {"kahwin-canon-d": canon, "kahwin-bridal-chorus": bridal, "terkini-lembayung": lembayung, "terkini-janji-kita": janji, "terkini-tarian-kita": tarian,
         "klasik-joget-seri": joget, "klasik-zapin-restu": zapin, "campur-riang-kenduri": riang, "campur-malam-berinai": berinai}


def bina(nama, keluar):
    L = SEMUA[nama]()
    mid, wav, mp3 = (keluar / f"{nama}.{x}" for x in ("mid", "wav", "mp3"))
    L.simpan(mid)
    subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.6", "-r", "44100", "-o", "synth.reverb.room-size=0.72", "-o", "synth.reverb.level=0.7", "-F", wav, SF2, mid], check=True, capture_output=True)
    saat = L.tamat * 60 / L.bpm + 2.2
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-af", f"loudnorm=I=-15:TP=-1.5:LRA=11,afade=t=out:st={saat - 2:.2f}:d=2", "-t", f"{saat:.2f}", "-ar", "44100", "-b:a", "192k", mp3], check=True)
    pv = AKAR / "muzik/preview" / f"{nama}.mp3"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp3, "-t", "30", "-af", "afade=t=out:st=27.5:d=2.5", "-b:a", "96k", pv], check=True)
    mid.unlink(); wav.unlink()
    return f"{nama}: {saat:.0f}s"


if __name__ == "__main__":
    keluar = Path(sys.argv[1]); keluar.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(4) as ex:
        for x in ex.map(lambda n: bina(n, keluar), sys.argv[2:] or SEMUA): print(x)
