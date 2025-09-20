
const carros = [
  { id: 1, marca: 'Toyota' },
  { id: 2, marca: 'Nissan' },
  { id: 3, marca: 'Chevrolet' }
];


const index = (req, res) => {
  res.render('habitacion12/index12', { carros });
};


const create = (req, res) => {
  res.render('habitacion12/create12');
};


const store = (req, res) => {
  const { marca } = req.body;
  const nuevo = { id: carros.length + 1, marca };
  carros.push(nuevo);
  res.redirect('/habitacion12');
};


const show = (req, res) => {
  const { id } = req.params;
  const carro = carros.find(c => c.id === parseInt(id, 10));
  if (!carro) return res.status(404).send('Carro no encontrado');
  res.render('habitacion12/show12', { carro });
};

module.exports = { index, create, store, show };
