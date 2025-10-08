class game {

    #username;
    #vida;
    #energia;
    #ki;

    constructor(username) {


        this.#username = username;
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.mostrar_stats();
        /* cierre de constructor  */
    }
    /*  */
    mostrar_stats() {
        console.log(`
            player:${this.#username},
            vida:${this.#vida},
            energia:${this.#energia},
            ki:${this.#ki}`
        );

    }

    decremento_vida() {
        this.#vida = this.#vida - 150 >= 0 ? this.#vida - 150 >= 0 : 0;
        this.mostrar_stats();


        /* cierre decremento vida */
    }

    decremento_vidaespe() {
        this.#vida = this.#vida - 350 >= 0 ? this.#vida - 350 >= 0 : 0;
        this.mostrar_stats();


        /* cierre decremento vida especial */
    }


    atk_basico(player) {
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 >= 0 : 0;
        this.#ki -= this.#ki - 200 >= 0 ? this.#ki - 200 >= 0 : 0;
        this.decremento_vida();
        /* cierre atk */
    }


    atk_especial() {
        this.#energia = this.#energia - 300 >= 0 ? this.#energia - 300 >= 0 : 0;
        this.#ki -= this.#ki - 500 >= 0 ? this.#ki - 350 >= 0 : 0;
        this.decremento_vidaespe();
        /* cierre atk */
    }


    /* cierre declass game */
}

/* let player1 = new game("goku");
let player2 = new game("piccolo");
player1.mostrar_stats();
player1.atk_basico(player2);
player2.mostrar_stats();
player2.atk_especial(player1);
player1.mostrar_stats();
 */

export default game;
