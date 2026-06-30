const set = require('./set');

test('create my set object', () => {
    const mySet = new Set();

    expect(mySet.size()).toBe(0);


    mySet.add(10);
    mySet.add(20);
    mySet.add(30);
    mySet.add(40);
    mySet.add(50);

    
    expect(mySet.size()).toBe(5);
    expect(mySet.values()).toEqual([10, 20, 30, 40, 50]);


    expect(mySet.remove()).toBe(10);
    expect(mySet.size()).toBe(4);
    expect(mySet.values()).toEqual([20, 30, 40, 50]);

    expect(mySet.has(10)).toBe(false);
    expect(mySet.has(20)).toBe(true);


    mySet.clear();
    
    expect(mySet.size()).toBe(0);
    expect(mySet.values()).toEqual([]);



    

})