const stack = require('./stack');

test('create my stack objects', () => {
    const myStack = new stack();

    myStack.push(30);
    myStack.push(40);
    myStack.push(50);
    myStack.push(60);
    myStack.push(70);
    expect(myStack.size()).toBe(5);
    expect(myStack.values()).toEqual([30, 40, 50, 60, 70]);

    expect(myStack.peek()).toBe(70);

    expect(myStack.pop()).toBe(70);
    expect(myStack.pop()).toBe(60);
    expect(myStack.pop()).toBe(50);
    
    
    expect(myStack.size()).toBe(2);

    expect(myStack.isEmpty()).toBe(false);
    myStack.clear();
    expect(myStack.isEmpty()).toBe(true);

});