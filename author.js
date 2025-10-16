// create capsule
document.addEventListener('DOMContentLoaded',()=>{
    const links=document.querySelectorAll('.nav-link');
    const sections=document.querySelectorAll('.section');
    const authorContainer=document.getElementById('authorContainer');

    
    
        
    


    let capsules=JSON.parse(localStorage.getItem('pocket_capsules')) || [];
    links.forEach(link=>{
        link.addEventListener('click',(e)=>{
            e.preventDefault();
            const target=link.getAttribute('data-target');
            sections.forEach(sec=>sec.classList.remove('active'));
            document.getElementById(target).classList.add('active');
        });
    });
    let flashcards=[];
    let quizzes=[];
function saveAll(){
    localStorage.setItem('pocket_capsules', JSON.stringify(capsules));

    
}

    
    
    


        
    
// function handleauthor
function renderAuthor(){
    authorContainer.innerHTML='';
        capsules.forEach(cap => {
            const div=document.createElement('div');
            div.className='capsule-card';
            div.innerHTML=`
            <strong>${cap.meta.title}</strong> |  ${cap.meta.subject} | ${cap.meta.level}  |  Updated:${cap.updatedAt}
            <br>
            <p>Notes:${cap.notes.join(',')}</p>
            <p>Flashcards: ${cap.flashcards.map(f=> `${f.front} ${f.back}` ).join(',')}</p>
            <p>Quiz:${cap.quiz.map(q=>`${q.question} (correct:${q.choices[q.answer]})`).join(',')}</p>
            <button class="editBtn">Edit</button>
            <button class="deleteBtn">Delete</button>
            `;
            authorContainer.appendChild(div);            


            div.querySelector('.editBtn').addEventListener('click',()=>{
                const newTitle=prompt('Title:', cap.meta.title);
                const newSubject=prompt('Subject:', cap.meta.subject);
                const newLevel=prompt('Level:', cap.meta.level);
                if(newTitle && newSubject && newLevel){
                    cap.meta.title=newTitle;
                    cap.meta.subject=newSubject;
                    cap.meta.level=newLevel;
                    cap.updatedAt=new Date().toISOString().split('T')[0];
                    saveAll(); 
                    renderAuthor();





                }


            });

            div.querySelector('.deleteBtn').addEventListener('click',()=>{
                if(confirm('Delete this capsule?')){
                    capsules=capsules.filter(cc=> cc.id !== cap.id);
                    saveAll(); renderAuthor();
                }
            });
            authorContainer.appendChild(div);

            
            
        });
    }

    

// click flashcards
    document.getElementById('addFlashcardBtn').addEventListener('click', ()=>{
        const front=document.getElementById('flashFront').value.trim();
        const back= document.getElementById('flashBack').value.trim();
        if(!front || !back) return alert('Fill both flashcard sides');
        flashcards.push({front, back});
        renderFlashcards();
        document.getElementById('flashFront').value='';
        document.getElementById('flashBack').value='';


    });

    function renderFlashcards(){
        const list=document.getElementById('flashList');
        list.innerHTML='';
        flashcards.forEach(f=>{
            const li=document.createElement('li');
            li.textContent=`${f.front} ${f.back}`;
            list.appendChild(li);

        });
    }
// click quiz

    document.getElementById('addQuizBtn').addEventListener('click',()=>{
        const question=document.getElementById('quizQuestion').value.trim();
        const choices=Array.from(document.querySelectorAll('.quizChoice')).map(c=>c.value.trim());
        const answer=parseInt(document.getElementById('quizAnswer').value);
        const explanation=document.getElementById('quizExplanation').value.trim();
        if (!question || choices.some(c=>!c)) return alert('please fill all the quiz fields');
        quizzes.push({question,choices,answer,explanation});
        renderQuizzes();

        document.getElementById('quizQuestion').value='';
        document.querySelectorAll('.quizChoice').forEach(c=>c.value='');
        document.getElementById('quizExplanation').value='';


        
    });

// render Quiz
    function renderQuizzes(){
        const list=document.getElementById('quizList');
        list.innerHTML='';
        quizzes.forEach(q=>{
            const li=document.createElement('li');
            li.textContent=`${q.question} (Answer: ${q.choices[q.answer]})`;
            list.appendChild(li);

        });
    }


    document.getElementById('saveCapsuleBtn').addEventListener('click',()=>{
        const title=document.getElementById('capsuleTitle').value.trim();
        const subject=document.getElementById('capsuleSubject').value.trim();
        const level=document.getElementById('capsuleLevel').value;
        const notes=document.getElementById('capsuleNotes').value.split(',').map(n=>n.trim()).filter(Boolean);

        if(!title|| !subject) return alert('please fill tilte and subject');
        const newCapsule={
            id: Date.now(),
            meta:{title,subject,level},
            notes,
            flashcards,
            quiz:quizzes,
            updatedAt:new Date().toISOString().split('T')[0]
        };

        capsules.push(newCapsule);

        saveAll();
        renderAuthor();

        sections.forEach(sec=>sec.classList.remove('active'));
            document.getElementById(target).classList.add('active');

    


        document.getElementById('capsuleTitle').value='';
        document.getElementById('capsuleSubject').value='';

        document.getElementById('capsuleNotes').value='';
        document.getElementById('flashFront').value='';
        document.getElementById('flashBack').value='';
        document.getElementById('quizQuestion').value='';
        document.querySelectorAll('.quizChoice').forEach(c=>c.value='');
        document.getElementById('flashList').innerHTML='';
        document.getElementById('quizList').innerHTML='';
        flashcards=[];
        quizzes=[];


        
        renderAuthor();

        









    });
    renderAuthor();
});