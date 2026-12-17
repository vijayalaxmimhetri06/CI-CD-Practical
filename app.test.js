const greet = require('./app');

test('Greeting Test', () => {
    expect(greet()).toBe("Hello DevOps");
});