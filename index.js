const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async () => {
    const data = await dynamo.scan({ TableName: 'Tasks' }).promise();
    return {
        statusCode: 200,
        body: JSON.stringify(data.Items)
    };
};
