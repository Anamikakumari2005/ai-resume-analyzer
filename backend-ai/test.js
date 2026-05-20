const { PDFParse } = require('pdf-parse');
// import { PDFParse } from 'pdf-parse';

async function run() {
	const parser = new PDFParse({ url: 'C:\\Users\\Asus\\OneDrive\\Desktop\\resumegenerate\\backend-ai\\INCOMEMIKA.pdf' });

	const result = await parser.getText();
	console.log(result.text);
}

run();