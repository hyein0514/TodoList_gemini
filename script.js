document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const todoTitleInput = document.getElementById('todo-title');
    const todoDetailsInput = document.getElementById('todo-details');
    const todoList = document.getElementById('todo-list');

    // 로컬 스토리지에서 Todo 목록 불러오기
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Todo 목록을 화면에 렌더링하는 함수
    const renderTodos = () => {
        todoList.innerHTML = ''; // 목록 초기화
        todos.forEach(todo => {
            const li = document.createElement('li');

            const itemHeader = document.createElement('div');
            itemHeader.className = 'todo-item-header';

            const titleSpan = document.createElement('span');
            titleSpan.textContent = todo.title;
            titleSpan.className = 'todo-title';

            const deleteButton = document.createElement('button');
            deleteButton.textContent = '삭제';
            deleteButton.addEventListener('click', (e) => {
                e.stopPropagation(); // 이벤트가 상위로 전파되는 것을 막음
                deleteTodo(todo.id);
            });

            itemHeader.appendChild(titleSpan);
            itemHeader.appendChild(deleteButton);

            const detailsP = document.createElement('p');
            detailsP.textContent = todo.details || '상세 내용이 없습니다.';
            detailsP.className = 'todo-details';
            detailsP.style.display = 'none'; // 기본적으로 숨김

            li.appendChild(itemHeader);
            li.appendChild(detailsP);

            // 헤더 클릭 시 상세 내용 토글
            itemHeader.addEventListener('click', () => {
                const isVisible = detailsP.style.display === 'block';
                detailsP.style.display = isVisible ? 'none' : 'block';
            });

            todoList.appendChild(li);
        });
    };

    // Todo를 저장하는 함수
    const saveTodos = () => {
        localStorage.setItem('todos', JSON.stringify(todos));
    };

    // Todo를 추가하는 함수
    const addTodo = (title, details) => {
        const newTodo = {
            id: Date.now(), // 간단한 고유 ID 생성
            title,
            details
        };
        todos.push(newTodo);
        saveTodos();
        renderTodos();
    };

    // Todo를 삭제하는 함수
    const deleteTodo = (id) => {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
    };

    // 폼 제출 이벤트 처리
    todoForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 폼 기본 동작 방지
        const title = todoTitleInput.value.trim();
        const details = todoDetailsInput.value.trim();

        if (title) {
            addTodo(title, details);
            todoTitleInput.value = '';
            todoDetailsInput.value = '';
        }
    });

    // 페이지 로드 시 Todo 목록 렌더링
    renderTodos();
});
