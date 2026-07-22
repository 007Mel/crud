const subBtn = document.querySelector('#sub-btn'),
  modify = document.querySelector('#modify');
((usernameInput = document.querySelector('#username')),
  (emailInput = document.querySelector('#email')),
  (payInput = document.querySelector('#pay')),
  (messageBox = document.querySelector('.message-box')),
  (editBox = document.querySelector('.edit-box')));

const dictToArray = (dict) => {
  const newArray = [],
    values = Object.values(dict);
  values.forEach((value) => {
    newArray.push(value);
  });
  return newArray;
};

const showBox = (...args) => {
  if (args.length === 1) {
    const [box] = args;
    box.classList.remove('hide', 'alert', 'success');
  } else if (args.length === 2) {
    const [box, inside] = args;
    document.querySelector('.edit-btn').addEventListener('click', () => {
      editInside(inside);
    });
    document.querySelector('.delete-btn').addEventListener('click', () => {
      deleteInside(inside);
    });
    box.classList.remove('hide', 'alert', 'success');
  }
};

const hideBox = (box) => {
  box.classList.add('hide');
};

const flash = (message, category) => {
  showBox(messageBox);
  messageBox.textContent = message;
  messageBox.classList.add(category);
  const span = document.createElement('span');
  span.textContent = 'X';
  span.classList.add('hide-btn');
  span.addEventListener('click', () => {
    hideBox(messageBox);
  });
  messageBox.appendChild(span);
};

const createTableColumn = (divClass, text) => {
  const newDiv = document.createElement('div');
  newDiv.classList.add(divClass);
  newDiv.textContent = text;
  return newDiv;
};

const createTableRow = () => {
  const newDiv = document.createElement('div');
  newDiv.classList.add('inside');
  return newDiv;
};

const resetInput = () => {
  username.value = '';
  email.value = '';
  pay.value = '';
};

const insertData = (action) => {
  if (usernameInput.value && emailInput.value && payInput.value) {
    if (!isNaN(payInput.value)) {
      action();
      resetInput();
    } else {
      flash('Pay must be a number', 'alert');
    }
  } else {
    flash('All cases must not be empty', 'alert');
  }
};

const showData = (res) => {
  res.forEach((element) => {
    const tab = createTableRow();
    boxes = [
      ['id-box', element.id],
      ['username-box', element.username],
      ['email-box', element.email],
      ['pay-box', element.pay],
    ];
    boxes.forEach((box) => tab.appendChild(createTableColumn(box[0], box[1])));
    document.querySelector('.table-body').appendChild(tab);
  });
  const columns = document.querySelectorAll('.inside');
  columns.forEach((column) => {
    column.addEventListener('click', (e) => {
      columns.forEach((column) => {
        if (column.classList.contains('cliqued')) {
          column.classList.remove('cliqued');
        }
      });

      const boxCliqued = event.target.parentElement;
      boxCliqued.classList.add('cliqued');
      showBox(editBox, boxCliqued);
    });
  });
};

const editInside = (box) => {
  hideBox(editBox);
  modify.classList.remove('hide');
  subBtn.classList.add('hide');
  const boxes = dictToArray(box.children);
  const textsBox = boxes.filter((textbox) => {
    return textbox;
  });
  usernameInput.value = textsBox[1].textContent;
  emailInput.value = textsBox[2].textContent;
  payInput.value = textsBox[3].textContent;
  modify.addEventListener('click', (e) => {
    e.preventDefault();
    insertData(() => {
      editData(textsBox[0].textContent);
    });
    modify.classList.add('hide');
    subBtn.classList.remove('hide');
  });
};

const deleteInside = (box) => {
  hideBox(editBox);
  const boxes = dictToArray(box.children);
  const textsBox = boxes.filter((textbox) => {
    return textbox;
  });
  deleteData(textsBox[0].textContent);
};

// Fetch api from flask
const getData = async () => {
  const url = 'http://localhost:5000/api/employees';

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const employees = await response.json();
    showData(employees);
  } catch (err) {
    console.error(err.message);
  }
};

const postData = async () => {
  const url = 'http://localhost:5000/api/employees';

  try {
    const response = await fetch(url, {
      method: 'POST',
      body: JSON.stringify({
        username: document.querySelector('#username').value,
        email: document.querySelector('#email').value,
        pay: document.querySelector('#pay').value,
      }),
    });
    flash(`Data has been added to the database`, 'success');
  } catch (err) {
    console.error(err.message);
  }
};

const editData = async (id) => {
  const url = `http://localhost:5000/api/employees/${id}`;

  try {
    const response = await fetch(url, {
      method: 'PUT',
      body: JSON.stringify({
        username: document.querySelector('#username').value,
        email: document.querySelector('#email').value,
        pay: document.querySelector('#pay').value,
      }),
    });
    flash(`List of employees has been updated`, 'success');
  } catch (err) {
    console.error(err.message);
  }
};

const deleteData = async (id) => {
  const url = `http://localhost:5000/api/employees/${id}`;

  try {
    const response = await fetch(url, {
      method: 'DELETE',
    });
    flash(`Data has been deleted`, 'success');
  } catch (err) {
    console.error(err.message);
  }
};

// Loading page
window.addEventListener('DOMContentLoaded', () => {
  hideBox(editBox);
  getData();
  subBtn.addEventListener('click', (e) => {
    e.preventDefault();
    insertData(postData);
  });
});
