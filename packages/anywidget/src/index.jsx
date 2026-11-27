import { createRoot } from 'react-dom/client';
import { filter } from 'unist-util-filter';
import { select } from 'unist-util-select';
import { toText } from 'myst-common';

import React, { useDeferredValue, useState, useMemo, useEffect } from 'react';

function matchesSearch(tableRow, query) {
  const corpus = toText(tableRow);
  return corpus.includes(query);
}

function App({ initialAST, setAST }) {
  const [text, setText] = useState('');
  const deferredText = useDeferredValue(text);
  const filteredAST = useMemo(() => {
    return filter(
      initialAST,
      (node) =>
        node.type !== 'tableRow' ||
        select('tableCell[header]', node) !== undefined ||
        matchesSearch(node, deferredText),
    );
  }, [initialAST, deferredText]);
  useEffect(() => {
    setAST(filteredAST);
  }, [filteredAST]);
  return <input placeholder="search" onChange={(e) => setText(e.target.value)} />;
}

export default {
  render({ model, el }) {
    const node = document.createElement('div');
    const root = createRoot(node);
    const initialAST = model.get('myst#children');
    const setAST = (ast) => model.set('myst#children', ast);
    root.render(<App initialAST={initialAST} setAST={setAST} />);
    el.appendChild(node);

    return () => {
      node.remove();
      root.unmount();
    };
  },
};
