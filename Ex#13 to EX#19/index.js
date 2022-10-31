//Changing Guest List: You just heard that one of your guests can’t make the dinner, so you need to send out a new set of invitations. You’ll have to think of someone else to invite.

let invitedguest = ['noman', 'ahmed', 'nasir'];

console.log(invitedguest);
document.write(`${invitedguest[0]} This is guest cant make dinner`)

document.write('<br/>')

invitedguest.splice(0, 1, `baber`)

// More GUEST 

invitedguest.splice(3, 3, "saleem", "kaleem", "Bilal")

invitedguest.splice(2, 0, "imran")

document.write(`WE JUST FOUND A BIGGER DINNER SO NOW MORE GUEST ARE ADDED`);


document.write(`</br>`)
document.write(`</br>`)
document.write(`</br>`)



document.write(`just found out that your new dinner table won’t arrive in time for the dinner, and  have space for only two guests.<br/>`)

invitedguest.splice(0, 3);

// Removing last names
invitedguest.splice(2,3);
console.log(invitedguest.length);







invitedguest.map((guest) => {
    return document.write(`${guest} PLEASE COME TO DINNER
    <br/>`)
})

document.write(`Guest : ${invitedguest.length}`)