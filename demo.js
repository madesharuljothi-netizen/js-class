let student = {
    name: "Madesh",
    fav_sub: "PE",
    hello: function(){
        console.log(this.fav_sub)
    }
}
student.hello()


class person {
    constructor(name, birthyear) {
        this.name = name;
        this.birthyear = birthyear
    }
}

obj1 = new person(100, "name")
console.log("birthyear")