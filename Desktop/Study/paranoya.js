var arr = [
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        email:"dmitro.porohov@yahoo.com"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru"
    },
];

// проста регулярка:
// 1 слово або два слова через крапку → букви/цифри
// домен тільки gmail.com або yahoo.com
var reg = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?@(gmail\.com|yahoo\.com)$/;

var trustedEmails = [];

for (var i = 0; i < arr.length; i++) {
    var email = arr[i].email;

    if (reg.test(email)) {
        trustedEmails.push(email);
    }
}

console.log(trustedEmails);