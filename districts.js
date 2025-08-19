const districts = [
  { id: 'District1', demand: Array(24).fill(0).map(() => Math.floor(Math.random() * 150)) },
  { id: 'District2', demand: Array(24).fill(0).map(() => Math.floor(Math.random() * 150)) },
  { id: 'District3', demand: Array(24).fill(0).map(() => Math.floor(Math.random() * 150)) }
];

module.exports = { districts };
