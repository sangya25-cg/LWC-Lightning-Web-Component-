import { LightningElement, api, wire } from 'lwc';
import getPortfolioAccount from '@salesforce/apex/PortfolioController.getPortfolioAccount';

export default class Portfolio extends LightningElement {
    @api accountId;

    account;
    error;

    @wire(getPortfolioAccount, { accountId: '$accountId' })
    wiredAccount({ data, error }) {
        console.log('Account Id:', this.accountId);

        if (data) {
            console.log('DATA RECEIVED', data);
            this.account = data;
        }

        if (error) {
            console.error('ERROR', JSON.stringify(error));
            this.error = error;
        }
    }
}