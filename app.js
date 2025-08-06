let age = prompt('Enter your age:');
alert('I am ' + age + ' years old');

let visits = localStorage.getItem('visitCount');

if (visits === null) {
    visits = 1;
} else {
    visits = parseInt(visits) + 1;
}

localStorage.setItem('visitCount', visits);

document.getElementById('visit-count').textContent = 'You have visited this site ' + visits + ' times.';

function clearVisits() {
    visits = 1;
    localStorage.setItem('visitCount', visits);

    document.getElementById('visit-count').textContent = 'You have visited this site ' + visits + ' times.';
}