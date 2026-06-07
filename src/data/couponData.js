let coupons = [];
let currentId = 1;
const getNextId = () => {
  return currentId++;
};

module.exports = {
  coupons,
  getNextId,
};
