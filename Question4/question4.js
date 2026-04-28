const chef = {
  name: "Chef Hyur",
  age: 29,
  makeBurger: (num = 1) => {
    console.log(`Ecco ${num} hamburger per te!`);
  },
};

const restaurant = {
  name: "Hyur's Burgers",
  address: {
    street: "Main Street",
    number: 123,
  },
  openingDate: new Date(2025, 3, 11),
  isOpen: false,
};

// Qual è il metodo migliore per clonare l’oggetto chef, e perché?

// il metodo migliore è usare lo spread operator, perchè è in grado di copiare le funzioni

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?

// il metodo migliore è utilizzare una structuredClone() perchè preserva il tipo di oggetto in questo caso Date
