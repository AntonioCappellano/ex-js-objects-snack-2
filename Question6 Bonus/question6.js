const chef = {
  name: "Chef Hyur",
  age: 29,
  makeBurger: (num = 1) => {
    console.log(`Ecco ${num} hamburger per te!`);
  },
  restaurant: {
    name: "Hyur's Burgers",
    welcomeClient: () => {
      console.log("Benvenuto!");
    },
    address: {
      street: "Main Street",
      number: 123,
      showAddress: () => {
        console.log("Main Street 123");
      },
    },
    isOpen: true,
  },
};

const chefCopy = {
  ...chef,
  restaurant: {
    ...chef.restaurant,
    address: {
      ...chef.restaurant.address,
    },
  },
};

console.log(chefCopy)

// Qual è il metodo migliore per clonare l’oggetto chef, e perché?

// utilizzare uno spread multilivello perchè l'oggetto è annidato con funzioni, quindi sarebbe corretto copiare manualmente ogni livello della struttura
