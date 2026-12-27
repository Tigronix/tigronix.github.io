// Selection rules from the Last Harvest perk planner.
function perkSelection(V) {
  let taken = {};
  const node = (t, id) => V[t].find(n => n.id === id);
  const parents = (t, id) => V[t].filter(n => n.unlocks.includes(id));

  // keep only what still has a way from the first column (a bridge must not hold itself up)
  function prune(t) {
    const left = new Set(), go = V[t].filter(n => n.col === 1 && taken[t].has(n.id));
    while (go.length) { const n = go.pop(); if (left.has(n.id)) continue; left.add(n.id); n.unlocks.filter(u => taken[t].has(u)).forEach(u => go.push(node(t, u))); }
    taken[t] = left;
  }
  function state(t, n) {
    if (taken[t].has(n.id)) return 'taken';
    if (n.blocks.some(b => taken[t].has(b))) return 'closed';
    const p = parents(t, n.id);
    return !p.length || p.some(x => taken[t].has(x.id)) ? 'open' : 'locked';
  }
  function click(t, id) {
    const n = node(t, id), s = state(t, n), p = parents(t, id), S = taken[t];
    if (s === 'taken') S.delete(id);
    else if (!p.length || p.some(x => S.has(x.id))) { n.blocks.forEach(b => S.delete(b)); S.add(id); }
    prune(t);
  }
  function load(b) { taken = {bolter:new Set(b.bolterPath), fist:new Set(b.fistPath)}; }
  const same = (a, b) => a.size === b.length && b.every(x => a.has(x));
  const keyOf = t => ['key_ranged','key_melee'].find(k => taken[t].has(k));
  const path = t => Array.from(taken[t]);
  const reset = t => taken[t].clear();
  const matches = b => ['bolter','fist'].every(t => same(taken[t],b[t+'Path']));
  const canTake = (t,id) => {
    const p = parents(t,id);
    return !p.length || p.some(x => taken[t].has(x.id));
  };
  load(V.builds[0]);
  return {node, parents, load, state, click, reset, path, keyOf, matches, canTake};
}
