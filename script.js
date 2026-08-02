const questions = document.querySelectorAll(".question");

questions.forEach(question => {

    question.addEventListener("click", function(){

        const answer = this.nextElementSibling;
        const icon = this.querySelector(".icon");

        if(answer.style.maxHeight){

            answer.style.maxHeight = null;
            icon.innerHTML = "+";

        }else{

            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.innerHTML = "×";

        }

    });

});