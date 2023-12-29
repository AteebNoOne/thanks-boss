<template>
  <div class="d-flex justify-content-center" style="margin: 96px 10px 20px;">
    <img src="@/assets/logo.png" />
    <nav style="--bs-breadcrumb-divider: '>'" aria-label="breadcrumb">
      <ol class="breadcrumb">
        <li class="breadcrumb-item special-style" v-for="(breadcrumb, index) in breadcrumbs" :key="index">
          <a :href="breadcrumb.href">{{ breadcrumb.text }}</a>
        </li>
      </ol>
    </nav>
  </div>
  <div class="formulaire-container mycontainer--bg mycontainer--ellipsis">
    <div class="formulaire-formulaire">
      <div class="formulaire-contact">

        <img src="../../assets/Contact.png" alt="Vector3282" class="formulaire-vector" />

      </div>
      <span class="formulaire-text DesktopTitel3">
        <span>
          Nous contacter

        </span>
      </span>
      <span class="formulaire-text02">
        <div class="formulaire-text03" style="margin-bottom: 15px;">
          <div>
            Vous êtes recruteur ?
          </div>
          <span></span>
        </div>
        <div class="formulaire-text07">
          <span>
            Notre équipe est à votre écoute pour tout renseignement sur nos offres
            de souscription et tout soutien pour appréhender sereinement
            l&apos;utilisation de Thanks Boss.
          </span>
          <br />
          <span></span>
        </div>
        <div class="formulaire-text11" style="margin-top: 15px; margin-bottom: 15px;">
          <span>Vous êtes candidat ?</span>
          <br />
          <span></span>
        </div>
        <span class="formulaire-text15">
          N’hésitez pas à nous adresser toute question relative à la création de
          votre compte candidat ou l’utilisation de la plateforme.
        </span>
        <div>
          <span class="formulaire-text16">Important :</span>
          <span class="formulaire-text17">
            Merci de ne pas déposer de candidature via ce formulaire. Pour vous
            mettre en contact avec les entreprises qui recrutent, postulez sur les
          </span>
          <span class="formulaire-text18">offres de jobs</span>
          <span> référencées sur la plateforme.</span>
        </div>
      </span>
      <div class="formulaire-email">
        <div class="formulaire-champgrandsimple">
          <div class="formulaire-saisie w-100">
           
              <!-- <input type="email" class="form-control border-0 " id="exampleFormControlInput1"
                placeholder="name@example.com"> -->
                <input class="inner-input" placeholder="name@example.com" style="height: 36px;">
           
          </div>
        </div>
        <span class="formulaire-text22 CommonBodyStrong">
          <span>E-mail</span>
        </span>
      </div>
      <div class="formulaire-email">
        <div class="formulaire-champgrandsimple">
          <div class="formulaire-saisie w-100">
            <input class="inner-input" placeholder="" style="height: 36px;">
          </div>
        </div>
        <span class="formulaire-text22 CommonBodyStrong">
          <span>Votre prénom</span>
        </span>
      </div>
      <div class="formulaire-email">
        <div class="formulaire-champgrandsimple">
          <div class="formulaire-saisie w-100">
            <input class="inner-input" placeholder="" style="height: 36px;">
          </div>
        </div>
        <span class="formulaire-text22 CommonBodyStrong">
          <span>Vous êtes</span>
        </span>
      </div>

      <div class="formulaire-voustes">
        <div class="formulaire-champ">
          <div class="formulaire-frame15 w-100">
            <div class="formulaire-saisie3 w-100">
              <span class="formulaire-text30 CommonBody w-100">

                <div class="custom-select">
                        <select class="sélectionnez">
                          <option class="select-option">Sélectionnez</option>
                          <option class="custom-option" value="">1</option>
                          <option class="custom-option" value="">2</option>
                        </select>
                      </div>
              </span>
            </div>

          </div>
        </div>
        <span class="formulaire-text32 CommonBodyStrong">
          <span>Vous êtes</span>
        </span>
      </div>
      <div class="formulaire-message">
        <div class="formulaire-libell">
          <span class="formulaire-text34 CommonBodyStrong">
            <span>Message</span>
          </span>
        </div>
        <textarea class="formulaire-champgrandsaisielibre w-100 textarea">
        </textarea>
      </div>
      <div class="formulaire-cta">
        <div class="formulaire-annuler">
          <div class="formulaire-saisie4">
            <span class="formulaire-text37 CommonBodyStrong">
              <span>Annuler</span>
            </span>
          </div>
        </div>
        <div class="formulaire-envoyer" >
          <div class="formulaire-saisie5">
            <span class="formulaire-text39 CommonBodyStrong">
              <span>Envoyer</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <CustomDialogue
      v-if="showPopup"
      :scope="scope"
      :title="popupTitle"
      :description="popupDescription"
      :option="option"
      :singleButtonText="singleButtonText"
      :pairBtn1="pairBtn1"
      :pairBtn2="pairBtn2"
      :btnReverse="btnReverse"
      :onClose="handlePopupClose"
      @onAction="handlePopupAction"
    />
</template>

<script>
import CustomDialogue from '@/components/popups/CustomDialogue.vue';

export default {
  name: 'Contact',
  components:{
    CustomDialogue
  },
  data() {
    return {
      showPopup: false,
      scope:'',
      popupTitle: '',
      popupDescription: '',
      option:'',
      singleButtonText:'',
      pairBtn1:'',
      pairBtn2:'',
      btnReverse:false,
      infoPopupClosed:false,
      breadcrumbs: [
        { text: "> Nous contacter", href: "#" },
      ]
    }
  },
  created() {
    this.openInfoPopup();
  },
  methods:{
    openInfoPopup(){
      this.showPopup = true,
      this.scope = 'information';
      this.popupTitle= "Votre abonnement « One-shot » expire dans 5 jours."
      this.popupDescription= "Si vous avez publié une annonce et souhaitez la maintenir au-delà de votre période d’essai, n’hésitez pas à souscrire à une de nos formules «forfait» ou «custom». </br>L’un comme l’autre vous permettra de profiter des services de Thanks-Boss à plus long terme !"
      this.option = 'single'
      this.singleButtonText = 'Prolonger l’expérience Thanks-Boss';
    },
    openErrorPopup(){
      this.showPopup = true,
      this.scope = 'error';
      this.popupTitle= "Vous n'avez pas la permission d'accéder à la page que vous essayez d'afficher.";
      this.popupDescription= "Si vous possédez un compte lié à l’espace “Recruteurs”, il suffit de vous connecter. </br>Sinon, n’hésitez pas à en créer un, en souscrivant à une de nos offres.";
      this.option = 'pair'
      this.pairBtn1 = "Se connecter"
      this.pairBtn2 = "Souscrire à une offre"
      this.btnReverse = true;
    },
    
    handlePopupAction(payload) {
      console.log('Popup Action:', payload);
      if(!this.infoPopupClosed){
        this.showPopup = false;
        this.infoPopupClosed = true;
        this.openErrorPopup();
      }
      else{
        this.showPopup = false;
      }
    },
    handlePopupClose() {
      if(!this.infoPopupClosed){
        this.showPopup = false;
        this.infoPopupClosed = true;
        this.openErrorPopup();
      }
      else{
        this.showPopup = false;
      }
    },
  }
}
</script>

<style scoped>
.mycontainer--bg {
  max-width: 1440px;
  background-color: #fff;
  background-image: url("@/assets/visuel_TB_grand.png"), url("@/assets/Ellipse_0.png");
  background-repeat: no-repeat, no-repeat;
  margin-left: auto;
  margin-right: auto;
}

.mycontainer--ellipsis {
  /* Last value e.g. 700 is vertical to move ellipsis */
  background-position: 0px 148px, 1246px 586px;
}

nav {
  font-size: 18px;
  margin-top: 16px;
  margin-left: 26px;
}

/* Set active */
.special-style a {
  text-decoration: none;
  border-bottom: 3px solid #FBDE2F;
}

.breadcrumb-item+.breadcrumb-item::before {
  float: left;

  color: var(--bs-breadcrumb-divider-color);
  content: var(--bs-breadcrumb-divider, "/");

}

.breadcrumb-item+.breadcrumb-item::before {
  content: none;
  margin-left: 40px;
}

.breadcrumb-item+.breadcrumb-item {
  padding-left: 20px;
}

img {
  width: 184px;
}

a {
  color: #000000;
  text-decoration: none;
}

/* Exported mostly */

.formulaire-container {
  width: 100%;
  display: flex;
  overflow: auto;
  min-height: 100vh;
  align-items: center;
  flex-direction: column;
}

.formulaire-formulaire {
  gap: 20px;
  width: 844px;
  height: auto;
  display: flex;
  padding: 58px 110px;
  align-items: center;
  flex-shrink: 0;
  border-color: rgba(196, 196, 196, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 20px;
  flex-direction: column;
  background-color: var(--dl-color-gray-light);
  margin-bottom: 103px;
}

.formulaire-contact {
  width: 247.9637451171875px;
  height: 127.36000061035156px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-vector {

  width: 250px;
  position: absolute;
}


.formulaire-vector02 {
  top: 68.77959442138672px;
  left: 58.97117614746094px;
  width: 77px;
  height: 59px;
  position: absolute;
}

.formulaire-vector03 {
  top: 10.637694358825684px;
  left: 39.72480392456055px;
  width: 6px;
  height: 10px;
  position: absolute;
}

.formulaire-vector04 {
  top: 0.3666067123413086px;
  left: 13.755945205688477px;
  width: 40px;
  height: 54px;
  position: absolute;
}

.formulaire-vector05 {
  top: 4.85597038269043px;
  left: 0px;
  width: 41px;
  height: 26px;
  position: absolute;
}

.formulaire-vector06 {
  top: 17.442554473876953px;
  left: 0.38984107971191406px;
  width: 40px;
  height: 29px;
  position: absolute;
}

.formulaire-vector07 {
  top: 0px;
  left: 25.676559448242188px;
  width: 15px;
  height: 11px;
  position: absolute;
}

.formulaire-vector08 {
  top: 2.9233217239379883px;
  left: 34.43038558959961px;
  width: 8px;
  height: 10px;
  position: absolute;
}

.formulaire-vector09 {
  top: 5.895377159118652px;
  left: 38.57177734375px;
  width: 6px;
  height: 9px;
  position: absolute;
}

.formulaire-vector10 {
  top: 13.057565689086914px;
  left: 88.39839172363281px;
  width: 7px;
  height: 9px;
  position: absolute;
}

.formulaire-vector11 {
  top: 0px;
  left: 79.79080200195312px;
  width: 16px;
  height: 16px;
  position: absolute;
}

.formulaire-vector12 {
  top: 16.287731170654297px;
  left: 61.195098876953125px;
  width: 61px;
  height: 51px;
  position: absolute;
}

.formulaire-vector13 {
  top: 59.18129348754883px;
  left: 85.19889831542969px;
  width: 24px;
  height: 26px;
  position: absolute;
}

.formulaire-vector14 {
  top: 73.3107681274414px;
  left: 60.854087829589844px;
  width: 53px;
  height: 54px;
  position: absolute;
}

.formulaire-vector15 {
  top: 70.3728256225586px;
  left: 109.20285034179688px;
  width: 24px;
  height: 16px;
  position: absolute;
}

.formulaire-vector16 {
  top: 75.25965881347656px;
  left: 126.22309875488281px;
  width: 6px;
  height: 13px;
  position: absolute;
}

.formulaire-vector17 {
  top: 76.88373565673828px;
  left: 124.27421569824219px;
  width: 4px;
  height: 13px;
  position: absolute;
}

.formulaire-vector18 {
  top: 79.64466094970703px;
  left: 119.07716369628906px;
  width: 6px;
  height: 11px;
  position: absolute;
}



.formulaire-vector19 {
  top: 14.681591987609863px;
  left: 0.000002622025476739509px;
  width: 9px;
  height: 14px;
  position: absolute;
}

.formulaire-vector20 {
  top: -0.000002140799779226654px;
  left: 5.558632850646973px;
  width: 35px;
  height: 41px;
  position: absolute;
}

.formulaire-vector21 {
  top: 13.090044975280762px;
  left: 28.270641326904297px;
  width: 4px;
  height: 14px;
  position: absolute;
}

.formulaire-vector22 {
  top: 15.216395378112793px;
  left: 18.883520126342773px;
  width: 4px;
  height: 2px;
  position: absolute;
}

.formulaire-vector23 {
  top: 11.777209281921387px;
  left: 32.83771896362305px;
  width: 6px;
  height: 3px;
  position: absolute;
}

.formulaire-vector24 {
  top: 22.490238189697266px;
  left: 21.346248626708984px;
  width: 4px;
  height: 2px;
  position: absolute;
}

.formulaire-vector25 {
  top: 20.38886833190918px;
  left: 34.842742919921875px;
  width: 4px;
  height: 2px;
  position: absolute;
}

.formulaire-vector26 {
  top: 10.60348129272461px;
  left: 11.760905265808105px;
  width: 14px;
  height: 18px;
  position: absolute;
}

.formulaire-vector27 {
  top: 8.556495666503906px;
  left: 30.243955612182617px;
  width: 14px;
  height: 18px;
  position: absolute;
}

.formulaire-vector28 {
  top: 15.217584609985352px;
  left: 4.429224491119385px;
  width: 27px;
  height: 3px;
  position: absolute;
}

.formulaire-vector29 {
  top: 8.37979793548584px;
  left: 10.508583068847656px;
  width: 31px;
  height: 33px;
  position: absolute;
}

.formulaire-vector30 {
  top: 0px;
  left: 0px;
  width: 38px;
  height: 34px;
  position: absolute;
}

.formulaire-vector31 {
  top: 8.672100067138672px;
  left: 0.471832275390625px;
  width: 15px;
  height: 16px;
  position: absolute;
}

.formulaire-vector32 {
  top: 35.002105712890625px;
  left: 9.640403747558594px;
  width: 5px;
  height: 1px;
  position: absolute;
}

.formulaire-vector33 {
  top: 32.962894439697266px;
  left: 6.7167510986328125px;
  width: 1px;
  height: 4px;
  position: absolute;
}

.formulaire-vector34 {
  top: 34.38178634643555px;
  left: 10.023399353027344px;
  width: 5px;
  height: 1px;
  position: absolute;
}

.formulaire-vector35 {
  top: 36.482093811035156px;
  left: 6.3851165771484375px;
  width: 4px;
  height: 1px;
  position: absolute;
}

.formulaire-vector36 {
  top: 35.39059829711914px;
  left: 9.748245239257812px;
  width: 1px;
  height: 4px;
  position: absolute;
}

.formulaire-vector37 {
  top: 8.368220329284668px;
  left: 26.72649383544922px;
  width: 6px;
  height: 3px;
  position: absolute;
}

.formulaire-vector38 {
  top: 7.612456321716309px;
  left: 27.776588439941406px;
  width: 6px;
  height: 3px;
  position: absolute;
}

.formulaire-vector39 {
  top: 5.600284099578857px;
  left: 23.518630981445312px;
  width: 3px;
  height: 5px;
  position: absolute;
}

.formulaire-vector40 {
  top: 12.883515357971191px;
  left: 25.377273559570312px;
  width: 5px;
  height: 3px;
  position: absolute;
}

.formulaire-vector41 {
  top: 8.161325454711914px;
  left: 24.10608673095703px;
  width: 5px;
  height: 2px;
  position: absolute;
}

.formulaire-vector42 {
  top: 41.23481369018555px;
  left: 5.314239501953125px;
  width: 29px;
  height: 28px;
  position: absolute;
}

.formulaire-vector43 {
  top: 106.9625015258789px;
  left: 0px;
  width: 248px;
  height: 20px;
  position: absolute;
}


.formulaire-text {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: center;
  line-height: 140.9999966621399%;
}

.formulaire-text02 {
  color: rgba(0, 0, 0, 1);
  width: 622px;
  height: auto;
  font-size: 18px;
  font-style: SemiBold;
  text-align: left;
  font-family: Outfit;
  font-weight: 600;
  line-height: 140.9999966621399%;
  font-stretch: normal;
  text-decoration: none;
}

.formulaire-text03 {
  font-weight: 600;
}

.formulaire-text07 {
  font-weight: 300;
}

.formulaire-text11 {
  font-weight: 600;
}

.formulaire-text15 {
  font-weight: 300;
}

.formulaire-text16 {
  font-weight: 600;
}

.formulaire-text17 {
  text-decoration: NONE;
}

.formulaire-text18 {
  text-decoration: UNDERLINE;
}

.formulaire-email {
  width: 620px;
  height: 85px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-champgrandsimple {
  gap: 10px;
  top: 36.0244140625px;
  left: 0px;
  width: 622px;
  display: flex;
  padding: 6px 20px;
  overflow: hidden;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.formulaire-saisie {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.formulaire-text20 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text22 {
  left: 20px;
  color: rgba(0, 0, 0, 1);
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}




.formulaire-voustes {
  width: 620px;
  height: 85px;
  display: flex;
  position: relative;
  align-items: flex-start;
  flex-shrink: 0;
}

.formulaire-champ {
  gap: 10px;
  top: 36.0244140625px;
  left: 0px;
  width: 622px;
  display: flex;
  padding: 10px 20px;
  overflow: hidden;
  position: absolute;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
}

.formulaire-frame15 {
  gap: 150px;
  display: flex;
  align-self: stretch;
  align-items: center;
  flex-shrink: 0;
  justify-content: space-between;
}

.formulaire-saisie3 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.formulaire-text30 {
  color: var(--dl-color-gray-dark);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-text32 {
  left: 20px;
  color: rgba(0, 0, 0, 1);
  height: auto;
  position: absolute;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-message {
  gap: 11px;
  width: 622px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  flex-direction: column;
}

.formulaire-libell {
  gap: 10px;
  display: flex;
  padding: 0 0 0 20px;
  align-items: flex-start;
}

.formulaire-text34 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-champgrandsaisielibre {

  gap: 10px;
  width: 623px;
  height: 130px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: flex-start;
  flex-shrink: 0;
  border-radius: 5px;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
  border: none;
}

.formulaire-cta {
  gap: 20px;
  width: 624px;
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  justify-content: space-between;
}

.formulaire-annuler {
  gap: 10px;
  width: 300px;
  display: flex;
  padding: 12px 0 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-color: rgba(0, 0, 0, 1);
  border-style: solid;
  border-width: 1px;
  border-radius: 5px;
  justify-content: center;
}

.formulaire-saisie4 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.formulaire-text37 {
  color: rgba(0, 0, 0, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}

.formulaire-envoyer {
  gap: 10px;
  width: 300px;
  display: flex;
  padding: 12px 20px;
  overflow: hidden;
  align-items: center;
  flex-shrink: 0;
  border-radius: 5px;
  justify-content: center;
  background-color: rgba(0, 0, 0, 1);
}

.formulaire-saisie5 {
  gap: 20px;
  display: flex;
  align-items: flex-start;
}

.formulaire-text39 {
  color: rgba(255, 255, 255, 1);
  height: auto;
  text-align: left;
  line-height: 140.9999966621399%;
}
</style>