let card=[
  {id:1,title:"Product 1",price:7000,pic:"../pics/l1.jfif",des:"best product"},
  {id:2,title:"Product 2",price:6000,pic:"../pics/l2.jfif",des:"best product"},
  {id:3,title:"Product 3",price:8000,pic:"../pics/l3.jfif",des:"best product"}
]
document.write(`
  <div class="container">
  <div class="row">
  `)


for(i=0;i<card.length;i++){
document.write(`
   <div class="col-md-4">
      <div class="card" style="width: 18rem;">
  <img src="${card[i].pic}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${card[i].title}</h5>
    <p class="card-text">${card[i].des}</p>
    <p class="card-text">${card[i].price}pkr</p>
    <a href="detail.html?id=${card[i].id}" class="btn btn-primary">more info</a>
    
  </div>
</div>
    </div>
  `)
}


  document.write(`
     </div>
 </div>
    `)
