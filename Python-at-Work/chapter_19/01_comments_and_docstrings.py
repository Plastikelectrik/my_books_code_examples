# BAD: repeats the code
# multiply by 1.21
gross = net * 1.21

# GOOD: explains a decision a reader could not guess
# Spanish customers are billed at 21% VAT even when
# shipping from the UK (finance ruling, ticket FIN-482).
gross = net * ES_VAT_FACTOR
