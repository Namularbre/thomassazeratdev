
class JobComponent extends HTMLElement {
    public title: string = null!;
    private description: string = null!;
    /**
     * in the dataset split the technologies with commas in one string
     */
    private technologies: string[] = null!;
    private timestamp: string = null!;

    constructor() {
        super();
    }

    connectedCallback(): void {
        if (this.dataset.title) {
            this.title = this.dataset.title;
        } else {
            throw new Error("title is required");
        }

        if (this.dataset.description) {
            this.description = this.dataset.description;
        } else {
            throw new Error("description is required");
        }

        if (this.dataset.technologies) {
            this.technologies = this.dataset.technologies.split(',');
        } else {
            throw new Error("technologies is required");
        }

        if (this.dataset.timestamp) {
            this.timestamp = this.dataset.timestamp;
        } else {
            throw new Error("timestamp is required");
        }

        this.render();
    }

    render(): void {

        const technologiesHTML = document.createElement("ul");
        technologiesHTML.classList.add("stylized-ul");

        for (const technology of this.technologies) {
            const li = document.createElement("li");
            li.innerText = technology;
            technologiesHTML.appendChild(li);
        }

        const template = document.createElement("template");
        template.innerHTML = `
            <li class="bordered">
                <h3></h3>
                <p>${this.timestamp}</p>
                <p>${this.description}</p>
                ${technologiesHTML}
            </li>
        `;

        const clone = template.content.cloneNode(true) as DocumentFragment;
        const h3 = clone.querySelector("h3")!;
        h3.innerText = this.title;

        const ps = clone.querySelectorAll('p');

        ps[0]!.innerText = this.timestamp;
        ps[1]!.innerText = this.description;

        const li = clone.querySelector("li")!;
        li.appendChild(technologiesHTML);

        this.appendChild(clone);
    }
}

export default JobComponent;
