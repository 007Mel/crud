import json
from flask import Flask, request
from flask_cors import CORS

app = Flask(__name__)

CORS(app)
app.secret_key = '9fbd817426d38eb69eb3f14be080580b'

users = [
    {'id': 1, 'username': 'Mel', 'email': 'mel@blog.com', 'pay': 1325.75},
    {'id': 2, 'username': 'Rayan', 'email': 'rayan@mac.com', 'pay': 225},
    {'id': 3, 'username': 'Jon', 'email': 'jon@gmail.com', 'pay': 1000},
]

@app.route('/')
def home():
    return '<h1>Hello From Flask</h1>'

@app.route('/api/employees')
def get_users():
    params = request.args
    return users

@app.route('/api/employees', methods=['POST'])
def add_user():
    body = json.loads(request.data)
    new_user = {'id': len(users) + 1, 'username': body['username'], 'email': body['email'], 'pay': body['pay']}
    users.append(new_user)
    return 'OK CREATED', 201

@app.route('/api/employees/<id>', methods=['GET', 'PUT', 'DELETE'])
def indexing_user(id):
    try:
        parsed_id = int(id)
        for user in users:
            if user['id'] == parsed_id:
                user_index = users.index(user)
                match request.method:
                    case 'GET':
                        return user, 200
                    case 'PUT':
                        body = json.loads(request.data)
                        updated_user = {'id': user['id'], 'username': body['username'], 'email': body['email'], 'pay': body['pay']}
                        users[user_index] = updated_user
                        return updated_user, 200
                    case 'DELETE':
                        del users[user_index]
                        return 'OK', 200

    except ValueError:
        return 'Bad Request', 400
    else:
        return 'Not Found', 404

if __name__ == '__main__':
    app.run(debug=True)
