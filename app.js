// ----------------------------------- Home Work ---------------------------------

// Получаем элементы
const textInput = document.getElementById('text-input');
const entered = document.getElementById('entered');
const remaining = document.getElementById('remaining');
const limitSlider = document.getElementById('limit');
const limitValue = document.getElementById('limit-value');
const clearBtn = document.getElementById('clear');
const exampleBtn = document.getElementById('example');

let maxLength = 50;


function updateCounters() {
    const currentLength = textInput.value.length;
    const left = maxLength - currentLength;
    
    entered.textContent = currentLength;
    remaining.textContent = left;
    
    if (left < 10) {
        remaining.style.color = left < 5 ? '#dc3545' : '#ffc107';
    } else {
        remaining.style.color = '#28a745';
    }
}


textInput.addEventListener('input', updateCounters);


limitSlider.addEventListener('input', function() {
    maxLength = Number(this.value);
    limitValue.textContent = maxLength;
    textInput.maxLength = maxLength;
    
    if (textInput.value.length > maxLength) {
        textInput.value = textInput.value.slice(0, maxLength);
    }
});


clearBtn.addEventListener('click', function() {
    textInput.value = '';
});


exampleBtn.addEventListener('click', function() {
    const exampleText = "Это пример текста для демонстрации работы счетчика символов.";
    
    if (exampleText.length > maxLength) {
        textInput.value = exampleText.slice(0, maxLength);
    } else {
        textInput.value = exampleText;
    } 
});































// -------------------------- Class Work ---------------------------------

// // class Helper {
// //   static getRandomId() {
// //     return Math.random().toString(36).substring(2, 8);
// //   }
// // }

// function getRandomId() {
//   return Math.random().toString(36).substring(2, 8);
// }

// class Popup {
//   constructor(options = {}) {
//     this.size = options.size ?? "medium";
//     this.title = options.title ?? "Вам новое уведомление!";
//     this.text = options.text ?? "";
//     this.type = options.type ?? "info";
//     this.position = options.position ?? "center";
//     this.timer = options.timer ?? null;

//     this.id = `popup-${getRandomId()}`;
//   }

//   show() {
//     const popup = document.createElement("div");
//     popup.id = this.id;

//     popup.classList.add("popup");
//     popup.classList.add(this.size);
//     popup.classList.add(this.type);
//     popup.classList.add(this.position);

//     // const popupTitle = document.createElement("span");
//     // popupTitle.classList.add("popup-title");
//     // popupTitle.textContent = this.title;

//     // const popupText = document.createElement("span");
//     // popupText.classList.add("popup-text");
//     // popupText.textContent = this.text;

//     // popup.append(popupTitle, popupText);

//     popup.innerHTML = `
//         <span class="popup-title">${this.title}</span>
//         <span class="popup-text">${this.text}</span>
//     `;

//     document.body.appendChild(popup);

//     if (this.timer !== null) {
//       const self = this;

//       setTimeout(function () {
//         self.close();
//       }, this.timer * 1000);
//     }
//   }

//   close() {
//     const popup = document.getElementById(this.id);
//     popup?.classList?.add("hide");
//     setTimeout(function () {
//       popup?.remove();
//     }, 3000);
//   }
// }

// const deadlinePopup = new Popup({
//   text: "До конца курса осталось 2 урока!",
//   type: "success",
//   position: "top-right",
//   size: "large",
//   timer: 3,
//     // title: "Оооо нееееттт!!!"
// });

// deadlinePopup.show();