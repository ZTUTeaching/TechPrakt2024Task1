let arr = [
    {
        name: "Petro",
        age: 19,
        title: "Frontend developer who enjoys working with React and modern UI design."
    },
    {
        name: "Sergiy",
        age: 21,
        title: "Backend developer specializing in Node.js and REST API development."
    },
    {
        name: "Andriy",
        age: 20,
        title: "Fullstack developer with experience in MERN stack projects."
    },
    {
        name: "Mykola",
        age: 22,
        title: "DevOps enthusiast working with Docker and cloud services."
    },
    {
        name: "Dmytro",
        age: 19,
        title: "C# developer building ASP.NET Web API applications."
    },
    {
        name: "Oleksandr",
        age: 23,
        title: "Mobile developer creating Android apps with Kotlin."
    },
    {
        name: "Ivan",
        age: 20,
        title: "Python developer focused on automation and data processing."
    },
    {
        name: "Roman",
        age: 24,
        title: "Software engineer interested in system architecture and clean code."
    },
    {
        name: "Vladyslav",
        age: 19,
        title: "Student of Software Engineering building web projects and Telegram bots."
    }
];

class UserPanels {
    #userArray;
    #stateArray;
    constructor(userArray) {
        this.#userArray = userArray;
        this.initializeStateArray();
        this.#build();
    }
    initializeStateArray() {
        this.#stateArray = new Array(this.#userArray.length);
        for(let i = 0; i < this.#stateArray.length; i++) {
            this.#stateArray[i] = false;
        }
    }
    saveState() {
        localStorage.setItem('panels-state', JSON.stringify(this.#stateArray));
    }
    loadState() {
        if (localStorage.getItem('panels-state')) {
            try {
                this.#stateArray = JSON.parse(localStorage.getItem('panels-state'));
            }
            catch (exception) {
                this.initializeStateArray();
                this.saveState();
            }
        }
    }
    #build() {
        this.loadState();
        let containerTag = document.createElement('div');
        for (let i = 0; i < this.#userArray.length; i++) {
            let divTag = document.createElement('div');
            divTag.classList.add('user');
            divTag.dataset['id'] = i.toString();
            if (this.#stateArray[i])
                divTag.classList.add('selected');
            for (let field in this.#userArray[i]) {
                let val = this.#userArray[i][field];
                let divField = document.createElement('div');
                divField.classList.add(field);
                divField.innerHTML = val;
                divTag.appendChild(divField);
            }
            containerTag.appendChild(divTag);
        }
        document.body.appendChild(containerTag);
        document.documentElement.addEventListener('click',
            (event) => {
                let tag = event.target;
                tag = tag.closest('.user');
                if (tag?.classList.contains('user')) {
                    let id = tag.dataset['id'];
                    this.#stateArray[id] =
                        !this.#stateArray[id];
                    this.saveState();
                    tag.classList.toggle('selected');
                }
            });
    }
}
let userPanels = new UserPanels(arr);
