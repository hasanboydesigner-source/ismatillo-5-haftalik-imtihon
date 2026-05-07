let catalog = [
  {
    id: "1",
    span: "BEST SELLER",
    img: "gp.webp",
    nomi: "DEEP SLEEP TONIC",
    price: "85$",
  },
  {
    id: "1",
    span: "BEST SELLER",
    img: "gp.webp",
    nomi: "DEEP SLEEP TONIC",
    price: "85$",
  },
  {
    id: "1",
    span: "BEST SELLER",
    img: "gp.webp",
    nomi: "DEEP SLEEP TONIC",
    price: "85$",
  },
  {
    id: "1",
    span: "BEST SELLER",
    img: "gp.webp",
    nomi: "DEEP SLEEP TONIC",
    price: "85$",
  },
];
function create() {
  let cards = document.querySelector(".cards");
  let card = hasanov.map((e) => {
    return `
    <div class="card bg-[#fff] p-[15px] rounded-[15px]">
      <span class="text-[12px] font-bold">${e.span}</span>
      <div class="img-box bg-[#ededed] my-[15px]">
        <img class="m-auto" src=${e.img} alt="" />
      </div>
      <div class="text gap-[30px] justify-between flex my-[10px]">
        <h4 class="text-[24px] font-bold text-[#08107a]">
          ${e.nomi}
        </h4>
        <p class="text-[12px] font-medium">${e.price}</p>
      </div>
    </div>`;
  });
  cards.innerHTML = card.join("");
}
create();
