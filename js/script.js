var sayMyName = function(name){
  alert('My name is ' + name);
}

var car = {

  // string
  make: 'VW',
  type: 'Polo',
  color: 'blue',

  // boolean
  isTurnedOn: false,

  // number
  numberOfWheels: 4,

  // array
  seats: [
    'seat 1',
    'seat 2',
    'seat 3',
    'seat 4'
  ],

  // method
  turnOn: function () {
    this.isTurnedOn = true;
  },
  fly: function () {
    alert('fly');
  },
  switchCar: function (isOn) {
    console.log('turn car ' + isOn);
    if (isOn == true) {
      this.isTurnedOn = true;
    } else {
      this.isTurnedOn = false;
    };
  }
};

console.log('hello there friends!');