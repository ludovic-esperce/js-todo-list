
/**
 * Déclaration d'une classe se comportant comme une énum.
 * 
 * Il est possible d'accéder à une valeur donnée en accéder directement à l'attribut static d'intérêt
 * 
 * Par exemple, pour obtenir le status "Awaiting" et le stocker dans une variable :
 * 
 * let status = Status.Awaiting;
 */
class Status {
	static Awaiting = new Status("en attente");
	static InProgress = new Status("en cours");
	static Over = new Status("terminé");

	constructor(name) {
		this._name = name;
	}
}

/**
 * Classe représentant un post-it à afficher.
 */
class PostIt extends HTMLDivElement {
	constructor(title, text, status) {
		super();
		this.innerHTML = text;

		this._title = title;
		this._text = text;
		this._status = status; // 3 status possibles : En attente, en cours, terminé
	}
}

customElements.define('postit', PostIt);

/* let element = new PostIt("Titre 1", "TES TEST TEST TEST", Status.Awaiting); */
const element = document.createElement('postit');

let awaitingDOM = document.querySelector('#awaiting');
awaitingDOM.appendChild(element);