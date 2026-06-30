const queque = require('./queque');


test('create my queque object', () => {
    const myQueque = new queque();
    expect(myQueque.isEmpty()).toBe(true);
    expect(myQueque.size()).toBe(0);


    myQueque.enqueque(10);
    myQueque.enqueque(20);
    myQueque.enqueque(30);
    myQueque.enqueque(40);
    myQueque.enqueque(50);
    myQueque.enqueque(60);

    expect(myQueque.size()).toBe(6);
    expect(myQueque.values()).toEqual([10, 20, 30, 40, 50, 60]);
    expect(myQueque.front()).toBe(10);
    expect(myQueque.rear()).toBe(60);



    expect(myQueque.dequeque()).toBe(10);
    expect(myQueque.size()).toBe(5);
    expect(myQueque.values()).toEqual([20, 30, 40, 50, 60]);


    expect(myQueque.isEmpty()).toBe(false);
    myQueque.clear();
    expect(myQueque.isEmpty()).toBe(true);
})