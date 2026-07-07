public with sharing class PortfolioController {

    @AuraEnabled(cacheable=true)
    public static Account getPortfolioAccount(Id accountId) {

        return [
            SELECT Id,
                   Name,
                   Phone,
                   Website,
                   Industry,
                   About_Me__c,
                   Skills__c,
                   Designation__c,
                   LinkedIn_URL__c
            FROM Account
            WHERE Id = :accountId
            LIMIT 1
        ];
    }
}