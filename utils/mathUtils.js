// Fibonacci
exports.generateFibonacci = (n) => {
    if (!Number.isInteger(n) || n <= 0) {
      throw new Error("Invalid fibonacci input");
    }
  
    const fib = [0, 1];
    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib.slice(0, n);
  };
  
  // Prime numbers
  exports.getPrimes = (arr) => {
    if (!Array.isArray(arr)) {
      throw new Error("Invalid prime input");
    }
  
    return arr.filter(num => {
      if (num <= 1 || !Number.isInteger(num)) return false;
      for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
      }
      return true;
    });
  };
  
  // HCF
  exports.getHCF = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error("Invalid hcf input");
    }
  
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    return arr.reduce((a, b) => gcd(a, b));
  };
  
  // LCM
  exports.getLCM = (arr) => {
    if (!Array.isArray(arr) || arr.length === 0) {
      throw new Error("Invalid lcm input");
    }
  
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const lcm = (a, b) => (a * b) / gcd(a, b);
  
    return arr.reduce((a, b) => lcm(a, b));
  };
  