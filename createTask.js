const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
    const { title } = JSON.parse(event.body);
    const id = uuidv4();
    await dynamo.put({
        TableName: 'Tasks',
        Item: { id, title }
    }).promise();

    return {
        statusCode: 200,
        body: JSON.stringify({ id, title })
    };
};
