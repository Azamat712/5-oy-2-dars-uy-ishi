const ism = prompt("String typedagi malumot kiriring");
const yosh = prompt("Number typedagi malumot kiriring");
const familiya = prompt("boolean typedagi malumot kiriring");
const savol = confirm("Malumotlaringizni togri kiritidingzmi?")
const sms = alert("Hamma malumotlar qabul qilindi")

alert(
    `
    Siz kiritgan ${ism + " sozi string typega tegishli"}
    Siz kiritgan ${yosh + " sozi number typega tegishli"}
    Siz kiritgan ${familiya + " sozi boolean typega tegishli"}
    `
)