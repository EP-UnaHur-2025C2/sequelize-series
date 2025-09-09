(async () => {
  const calculoComplejo = async (a, b) => {
    return new Promise((i, j) => {
      setTimeout(() => {
        if (b == 0) {
          j(new Error("No puedo calcular con b = 0"));
        } else i({ a, b, r: a + b });
      }, 2000);
    });
  };

  const multipicar = async (a, b) => {
    return new Promise((resolver, _) => {
      setTimeout(() => {
        resolver({ result: a * b });
      }, 1000);
    });
  };

  try {
    const result = await calculoComplejo(3, 5);
    const mult = await multipicar(result.b, result.r);
    console.log(mult);
  } catch (err) {
    console.error(err.message);
  }
})();
