let projects = [
  { id: 1, name: "Website Redesign" },
  { id: 2, name: "Mobile App" }
];

const getAll = () => Promise.resolve(projects);

export default { getAll };
