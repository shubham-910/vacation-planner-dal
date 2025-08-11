import AWS from 'aws-sdk';
import { BigQuery } from '@google-cloud/bigquery';


const dynamodb = new AWS.DynamoDB.DocumentClient({
    //  region: 'dynamo-db-region',
    //  accessKeyId: 'dynamo-accesskeyid',
    //  secretAccessKey: 'dynamo-secret-access',
    //  sessionToken: 'token-for-session from google',
 });
 console.log("After DynamoDB", dynamodb);
 // Initialize BigQuery
 const bigquery = new BigQuery({
     projectId: 'big-query-projectid',
     keyFilename: 'file-name for big query'
 });
 
 console.log("After BigQuery");

 const datasetId = 'serverless';
 const tableId = 'userdetails';
 
 export const handler = async (event) => {
     try {
         const deleteOldData = `DELETE FROM \`${datasetId}.${tableId}\` WHERE TRUE`;
         await bigquery.query({query: deleteOldData});
         console.log("Data Deleted");
         const params = {
             TableName: 'Users'
         };
         const data = await dynamodb.scan(params).promise();

         console.log("Data", data);
         const items = data.Items;
 
         // Prepare rows for BigQuery
         const rows = items.map(item => ({
             id: item.id, // Replace with your unique identifier field
             role: item.role,
             name: item.name,
             email: item.email
         }));
 
         // Insert data into BigQuery
         await bigquery.dataset(datasetId).table(tableId).insert(rows);
 
         console.log('Data exported successfully');
 
         return {
             statusCode: 200,
             body: JSON.stringify('Data exported successfully')
         };
     } catch (error) {
         console.error('Error exporting data:', error);
 
         return {
             statusCode: 500,
             body: JSON.stringify('Error exporting data')
         };
     }
 };