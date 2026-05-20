function filterCards(category, event){

    const cards = document.querySelectorAll('.card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    event.target.classList.add('active');

    cards.forEach(card => {

        if(category === 'all'){
            card.classList.remove('hidden');
        }
        else{

            if(card.dataset.category === category){
                card.classList.remove('hidden');
            }
            else{
                card.classList.add('hidden');
            }
        }
    });
}