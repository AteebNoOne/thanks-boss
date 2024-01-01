<template>
    <div class="popup">
        <div>
            <div class="popup-content" ref="popupContent">
                <div class="close">
                    <img style="cursor: pointer;" src="@/assets/popups/petit.png" alt="close" @click="onClose">
                </div>
                <div class="candidate-content-wrapper white">
                    <div class="prev-header">
                        <div class="header-container">
                            <div>
                                <div class="header-left">
                                    <div class="photo">
                                        <img src="@/assets/logo2.png" alt="logo">
                                    </div>
                                </div>
                                <div class="header-right">
                                    <p>Escale E-Santé</p>
                                    <h1>Product designer f/h</h1>
                                    <span>
                                        <img src="@/assets/Location.png" alt="location">
                                        <a href="#">Lille (59) / Hybride </a>
                                    </span>
                                    <span>
                                        <img src="@/assets/Terms_and_Conditions.png" alt="term">
                                        <a href="#">CDI / 36K - 45K € </a>
                                    </span>
                                    <span>
                                        <img src="@/assets/briefcase.png" alt="briefcase">
                                        <a href="#">Confirmé</a>
                                    </span>

                                    <div class="badge-y">
                                        <span>accessibilité</span>
                                        <span>B2 C</span>
                                        <span>ergonomie web</span>
                                    </div>

                                    <div class="badge-b">
                                        <span>social tech</span>
                                        <span>équipe</span>
                                        <span>forfait FMD</span>
                                        <span>espace détente</span>
                                        <span>sophrologie</span>
                                        <span>...</span>
                                    </div>
                                    <div class="header-date">
                                        <div class="date">Publié : JJ/MM/AAAA</div>
                                        <div class="date-badge">
                                            <img src="@/assets/Grand.png" alt="grand">
                                            <span>0</span>
                                        </div>
                                    </div>
                                    <div class="content-btn">
                                        <div class="btn-content">
                                            <span>Postuler</span>
                                        </div>
                                        <div><img src="@/assets/Bookmark_Grand.png" alt="book"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="prev-content">
                        <div class="content-box">
                            <h1>Qui sommes-nous ?</h1>
                            <p>L’Escale E-Santé est numéro 1 de la thérapie digitale. Nous bousculons les lignes car nous
                                pensons que le bien-être psychologique est la fondation du capital santé de chaque être
                                humain.
                                Pour nous, la thérapie est un droit et nous travaillons chaque jour pour permettre à tous
                                d'avoir accès à la santé mentale à chaque étape de sa vie.
                                Ainsi, nous proposons à nos patients de réaliser une thérapie 100% digitale, avec un
                                psychologue
                                diplômé, via notre plateforme. Le patient est amené à interagir avec son psychologue via des
                                exercices et des diagnostics entièrement digitalisés au quotidien.</p>
                        </div>

                        <div class="content-box">
                            <h1>Poste à pourvoir</h1>
                            <p>Nous sommes à la recherche d’un.e Product designer, passionné.e à l’idée de contribuer à
                                l’évolution d’une plateforme et d’une application en e-santé.</p>
                            <p>Ton rôle</p>
                            <p>Tu seras en charge du design de notre plateforme et de nos sites internet. Notre plateforme
                                est
                                multi-support : application mobile, web mobile, web desktop et web tablette. Un projet de
                                refonte est en cours et tu seras au cœur de celui-ci.</p>
                            <p>Tu travailleras au sein de l'équipe produit composée d'un designer, un chef de projet et 3
                                développeurs, et tu collaboreras avec les équipes marketing et santé.</p>
                            <p>Tes missions</p>
                            <ul>
                                <li>Comprendre et analyser les besoins des utilisateurs</li>
                                <li>Créer des parcours utilisateurs optimisés et fluides sur la plateforme</li>
                                <li>Réaliser les prototypes et/ou wireframes des interfaces</li>
                                <li>Prendre en charge la conception et la conduite des tests utilisateurs</li>
                                <li>Garantir la qualité des rendus et le suivi des livrables dans le respect l’UX design.
                                </li>
                                <li>Effectuer la veille des comportements et des pratiques utilisateurs</li>
                            </ul>
                        </div>

                        <div class="content-box">
                            <h1>Profil recherché</h1>
                            <p>Ton profil</p>
                            <ul>
                                <li>Tu as une bonne maitrise des normes d’accessibilité</li>
                                <li>Possèdes une expérience significative dans un poste similaire (2 ans minimum)</li>
                                <li>Des compétences sur le logiciel Figma</li>
                                <li>Tu es doté.e d’une appétence pour l’e-santé grand public</li>
                            </ul>
                            <p>Ce job est fait pour toi si...</p>
                            <ul>
                                <li>Tu attaches beaucoup d’importance à la qualité et au respect des délais</li>
                                <li>Tu es adepte du travail collaboratif</li>
                                <li>Sensible aux enjeux d’équité numérique</li>
                            </ul>
                        </div>

                        <div class="content-box">
                            <h1>Pourquoi nous rejoindre ?</h1>
                            <p>Travailler chez L’Escale E-Santé, c’est profiter de plusieurs avantages :</p>
                            <ul>
                                <li>mode hybride permettant la conciliation travail-famille</li>
                                <li>budget d’aménagement de bureau à domicile et casque d’écoute</li>
                                <li>accès à un espace détente au bureau, séances de sophrologie</li>
                                <li>politique santé & bien être.</li>
                            </ul>
                        </div>
                        <div class="content-btn m-auto">
                            <div class="btn-content">
                                <span>Postuler</span>
                            </div>
                            <div><img src="@/assets/Bookmark_Grand.png" alt="book"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
  
<script>
export default {
    name: "ShowJob",
    props: {
        onClose: {
            type: Function,
            default: null,
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
    },
    data() {
        return {
            expanded: false,
        };
    },

    methods: {

    },
};
</script>
  
<style scoped>
.white {}

div.candidate-content-wrapper {
    height: 950px;
    overflow-x: hidden;
    overflow-y: auto;
    margin-top: -4px;
    margin-right: 6px;
}
div.candidate-content-wrapper::-webkit-scrollbar {
    width: 21px;
}

div.candidate-content-wrapper::-webkit-scrollbar-button:single-button {
    display: block;
    border-style: solid;
    height: 16px;
    width: 21px;
}

div.candidate-content-wrapper::-webkit-scrollbar-button:single-button:vertical:decrement {
    border-width: 0 10px 10px 10px;
    border-color: transparent transparent #d9d9d9 transparent;
}

/* Down */
div.candidate-content-wrapper::-webkit-scrollbar-button:single-button:vertical:increment {
    border-width: 10px 10px 0 10px;
    border-color: #d9d9d9 transparent transparent transparent;
}

div.candidate-content-wrapper::-webkit-scrollbar-thumb {
    background-color: #e5e5e5;
    border-radius: 8px;
    top: auto;
    bottom: auto;
    height: 258px;
}

div.candidate-content-wrapper::-webkit-scrollbar-track {
    background-color: transparent;
}

div.candidate-content-wrapper::-webkit-scrollbar-corner {
    border-radius: 8px 8px 0 0;
}

.m-auto {
    margin: auto;
}

.popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 1050;
    outline: 0;

    padding: 223px 0;
}

.popup-content {
    position: relative;
    width: 100%;
    max-width: 1320px;
    height: 100%;
    border-radius: 20px;
    box-shadow: 0px 0px 14px 4px #0000001F;
    margin: auto;
    background-color: #F5F5F5;
    background-image: url("@/assets/visuel_TB_grand.png"),
        url("@/assets/Ellipse_0.png");
    background-repeat: no-repeat, no-repeat;
    background-position: 0px 362px, 1246px 1042px;
    overflow: auto;
}

.prev-header {
    background: white;
    border-radius: 20px 20px 0 0;
}

.close {
    text-align: right;
    padding: 25px;
    background-color: white;
}

.header-container {
    padding: 0 50px 70px;

}

.header-container>div {
    padding: 0 116px;
    display: flex;
    justify-content: space-between;
}

.header-right p {
    font-size: 30px;
}

.header-right h1 {
    font-size: 48px;
}

.header-right a {
    font-size: 18px;
    color: black;
    text-decoration: none;
    margin-right: 25px;
    margin-left: 2px;
    vertical-align: middle;
}

.badge-y {
    margin: 15px 0;
}

.badge-y span {
    padding: 4px 10px 4px 14px;
    background: #FBDE2F;
    margin-right: 15px;
    border-radius: 50px;
    font-size: 16px;
}

.badge-b span {
    padding: 4px 10px 4px 14px;
    background: #E5E5E5;
    margin-right: 15px;
    border-radius: 50px;
    font-size: 16px;
}

.header-date {
    margin: 40px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.date {
    font-size: 14px;
}

.date-badge img {
    width: 21px;
    height: 21px;
}

.photo {
    width: 266px;
    height: 266px;
    padding: 20px;
    border-radius: 10px;
    border: 1px solid #C4C4C4
}

.prev-content {
    margin: 80px auto 87px;
    width: 872px;
    box-shadow: 0px 0px 14px 4px #0000001F;
    padding: 50px 90px 40px;
    background-color: white;
}

.content-box {
    margin: 30px 0;
    padding-bottom: 40px;
    border-bottom: 1px solid #C4C4C4
}

.content-btn {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 207px;
}

.content-btn img {
    opacity: 0.2;
}

.btn-content {
    width: 138px;
    height: 49px;
    border-radius: 50px;
    background: #cccccc;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 24px;
}
</style>
  