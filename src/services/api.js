export const fetchComponents = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Resistor", box: { top: "25%", left: "15%", width: "12%", height: "8%" } },
        { id: 2, name: "Capacitor", box: { top: "45%", left: "60%", width: "8%", height: "20%" } },
        { id: 3, name: "Diode", box: { top: "65%", left: "30%", width: "15%", height: "10%" } },
        { id: 4, name: "Transistor", box: { top: "60%", left: "75%", width: "12%", height: "12%" } }
      ]);
    }, 600); // Wait slightly to simulate API network behavior
  });
};
