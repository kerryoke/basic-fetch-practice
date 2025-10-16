

function getAllUsers(){
    const url = 'https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json';
    fetch(url)
        .then(response => response.json())
        .then(users => {
            const container = document.getElementById('container');
            users.forEach(user => {
                const paragraph = document.createElement('p');
                paragraph.innerHTML = `${user.firstName} ${user.lastName} <br> ${user.email} <br> ${user.companyName} <br> Years employed: ${user.yearsEmployed}`;
                container.appendChild(paragraph); 
            })
        })
    
}

function getLessExperiencedUsers(){
    const url = 'https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json';
    fetch(url)
        .then(response => response.json())
        .then(users => {
            const container = document.getElementById('container');
            users.forEach(user => {
                if (user.yearsEmployed < 10){
                    const paragraph = document.createElement('p');
                    paragraph.innerHTML = `${user.firstName} ${user.lastName} <br> ${user.email} <br> ${user.companyName} <br> Years employed: ${user.yearsEmployed}`;
                    container.appendChild(paragraph);
                }
            })
        })

}

function clearAll(){
    const cards = document.getElementById('container');
    if (cards){
        cards.innerHTML = '';
    }
}


