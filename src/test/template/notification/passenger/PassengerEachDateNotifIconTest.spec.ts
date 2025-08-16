import { test, expect } from '@playwright/test';
import { TemplateCrudConstants } from '../../TemplateCrudConstants.js'; // Update the path as needed

test.describe('Test each days notification icon is correctly displayed', () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to the template page
        await page.goto('http://localhost:8080/template/openTemplate?id=1');
    });

    /**
     * Contexto: El Pasajero 1 no asiste el día 1.
     * Resultado esperado: 
     *      Al cargar la pantalla no se tiene que mostrar el
     *      icono de aviso de esa fecha (su div tiene que estar escondido).
     */
    test('When passenger does not assist, notification icon should be displayed in red', async ({ page }) => {
        //first passenger first date
        const passengerTdSelector = `#${TemplateCrudConstants.PASSENGER_TABLE_ID} tbody tr:nth-child(1) td:nth-child(2)`;

        // Check if the notification icon div is visible
         const notificationIconDivSelector = passengerTdSelector + ' ' + TemplateCrudConstants.NOTIFICATION_DIV_ICON_SELECTOR;
        const notificationIconDivElement = await page.$(notificationIconDivSelector);

        const isNotificationIconVisible = await notificationIconDivElement?.isVisible();
        expect(isNotificationIconVisible).toBeTruthy();
        
        // Check if the notification icon is red
        const notificationIconSelector = passengerTdSelector + ' ' + TemplateCrudConstants.NOTIFICATION_ICON_SELECTOR;
        const notificationIconElement = await page.$(notificationIconSelector);

        const isNotificationIconRed = (await notificationIconElement?.getAttribute('class') ?? '').includes('text-danger');
        expect(isNotificationIconRed).toBeTruthy();

    });
    
});