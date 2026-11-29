// Screenshot capture parameters and the selected seed.
export const shot=new URLSearchParams(location.search).get('shot');export const seed=Number(new URLSearchParams(location.search).get('seed')||7);
