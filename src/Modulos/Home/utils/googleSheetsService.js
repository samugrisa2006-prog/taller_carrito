// Importamos la URL de la hoja de cálculo desde las variables de entorno
const GOOGLE_SHEET_URL = import.meta.env.VITE_GOOGLE_SHEET_ENDPOINT;

const extractSheetId = (url) => {
    const matches = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
    return matches ? matches[1] : null;
};

const SHEET_ID = extractSheetId(GOOGLE_SHEET_URL);

export const fetchSheetData = async (sheetName = '') => {
    try {
        if (!SHEET_ID) throw new Error('ID de hoja de cálculo no válido');

        let publicCsvUrl = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv`;
        if (sheetName) publicCsvUrl += `&gid=${sheetName}`;

        const response = await fetch(publicCsvUrl);
        if (!response.ok) throw new Error(`Error al obtener datos: ${response.status}`);

        const csvText = await response.text();
        if (!csvText.trim()) throw new Error('La hoja de cálculo está vacía');

        return parseCSVToProducts(csvText);
    } catch (error) {
        console.error('Error al obtener datos de Google Sheets:', error);
        console.log('Usando datos de ejemplo debido al error');
        return getExampleProducts();
    }
};

const parseCSVToProducts = (csvText) => {
    const rows = csvText.split('\n').filter(row => row.trim() !== '');
    if (rows.length < 2) throw new Error('La hoja debe tener encabezados y al menos una fila de datos');

    const headers = parseCSVRow(rows[0]);
    const products = [];

    for (let i = 1; i < rows.length; i++) {
        const values = parseCSVRow(rows[i]);
        if (values.length === 0 || values.every(val => val === '')) continue;

        const product = {};
        headers.forEach((header, index) => {
            const cleanHeader = header.toLowerCase().trim();
            const value = values[index] ? values[index].trim() : '';
            if (cleanHeader.includes('nombre') || cleanHeader.includes('producto')) product.name = value;
            else if (cleanHeader.includes('precio')) product.price = parseFloat(value.replace(/[^\d.,]/g, '').replace(',', '.')) || 0;
            else if (cleanHeader.includes('stock') || cleanHeader.includes('cantidad')) product.stock = parseInt(value) || 0;
            else if (cleanHeader.includes('descripcion') || cleanHeader.includes('descripción')) product.description = value;
            else if (cleanHeader.includes('categoria') || cleanHeader.includes('categoría')) product.category = value;
            else if (cleanHeader.includes('imagen') || cleanHeader.includes('foto')) product.image = value;
            else product[cleanHeader] = value;
        });

        if (product.name) {
            product.id = i;
            products.push(product);
        }
    }
    return products;
};

const parseCSVRow = (row) => {
    const values = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"') inQuotes = !inQuotes;
        else if (char === ',' && !inQuotes) { values.push(current); current = ''; }
        else current += char;
    }
    values.push(current);
    return values;
};

// Datos de ejemplo usados como fallback cuando Google Sheets no está disponible
const getExampleProducts = () => [
    { id: 1, name: 'Tomates Cherry Orgánicos', description: 'Frescos y dulces, cultivados sin pesticidas.', price: 8500, stock: 50, category: 'Verduras', image: '' },
    { id: 2, name: 'Lechugas Hidropónicas', description: 'Crocantes y nutritivas, listas para ensalada.', price: 5000, stock: 30, category: 'Verduras', image: '' },
    { id: 3, name: 'Miel de Abejas Natural', description: '100% pura, sin conservantes ni aditivos.', price: 22000, stock: 15, category: 'Despensa', image: '' },
    { id: 4, name: 'Aguacate Hass Orgánico', description: 'Cremoso y delicioso, libre de químicos.', price: 4500, stock: 3, category: 'Frutas', image: '' },
    { id: 5, name: 'Panela Orgánica', description: 'Endulzante natural sin refinamiento.', price: 7000, stock: 0, category: 'Despensa', image: '' },
];
