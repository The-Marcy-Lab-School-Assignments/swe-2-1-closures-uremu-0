const makeIdFunc = () => {
  let id = 0;
  return () => {
    id += 1;
    return id;
  };
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  return function (guess) {
    if (attempts >= 3) {
      return "Account locked";
    }
    if (guess === correctPassword) {
      return true;
    } else {
      attempts += 1;
      if (attempts >= 3) {
        return "Account locked";
      }
      return false;
    }
  };
};

const makeMultiplier = (multiplier) => {
  return (arr) => arr.map(num => num * multiplier);
};

const makeFilterByLength = (maxLength) => {
  return (arr) => arr.filter(str => str.length <= maxLength);
};

const makeGradeTracker = () => {
  let grades = [];
  return {
    addGrade: (grade) => {
      if (typeof grade === "number" && grade >= 0 && grade <= 100) {
        grades.push(grade);
        return true;
      }
      return false;
    },
    getAverage: () => {
      if (grades.length === 0) return 0;
      return grades.reduce((a, b) => a + b, 0) / grades.length;
    }
  };
};

const makeShoppingList = () => {
  let items = [];
  return {
    getItems: () => [...items],
    addItem: (item) => {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },
    removeItem: (item) => {
      const idx = items.indexOf(item);
      if (idx !== -1) {
        items.splice(idx, 1);
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`);
        return true;
      } else {
        console.log(`${item} not found.`);
        return false;
      }
    }
  };
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
