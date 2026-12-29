/* Runs the student's Python in a closed box: no account, no saved data, no internet. */
addEventListener('message', async (e) => {
  if (e.source !== parent || typeof e.data?.code != 'string') return;
  let o = '',
    err;
  Sk.configure({
    output: (t) => {
      o += t;
      if (o.length > 2e4) throw Error('Too much output');
    },
    read: (f) => {
      if (!Sk.builtinFiles?.files[f]) throw Error("No module '" + f + "' here");
      return Sk.builtinFiles.files[f];
    },
    inputfun: () => '',
    __future__: Sk.python3,
    execLimit: 4000,
  });
  try {
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, e.data.code, true));
  } catch (x) {
    err = String(x).replace(
      'TimeLimitError: Program exceeded run time limit.',
      'This ran longer than four seconds. Is there a loop that never ends?',
    );
  }
  parent.postMessage({ k: e.data.k, o, e: err }, '*');
});
parent.postMessage({ ready: typeof Sk == 'object' ? 1 : 0 }, '*');
